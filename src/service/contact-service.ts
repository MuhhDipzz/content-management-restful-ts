import { Contact, User } from "@prisma/client";
import {
  ContactResponse,
  CreateContactRequest,
  SearchContactRequest,
  toContactResponse,
  UpdateContactRequest,
} from "../model/contact-model";
import { ContactValidation } from "../validation/contact-validation";
import { Validation } from "../validation/validation";
import { prismaClient } from "../application/database";
import { ResponseError } from "../error/response-error";
import { PageAble } from "../model/page-model";

export class ContactService {
  static async create(
    user: User,
    request: CreateContactRequest
  ): Promise<ContactResponse> {
    const createContact = Validation.validate(
      ContactValidation.CREATE,
      request
    );

    const record = {
      ...createContact,
      ...{ username: user.username },
    };

    const contact = await prismaClient.contact.create({
      data: record,
    });

    return toContactResponse(contact);
  }

  static async checkContactMustExist(
    username: string,
    id: number
  ): Promise<Contact> {
    const contact = await prismaClient.contact.findUnique({
      where: {
        id: id,
        username: username,
      },
    });

    if (!contact) {
      throw new ResponseError(404, "contact is not found!");
    }

    return contact;
  }

  static async get(user: User, id: number): Promise<ContactResponse> {
    const contact = await this.checkContactMustExist(user.username, id);
    return toContactResponse(contact);
  }

  static async update(
    user: User,
    request: UpdateContactRequest
  ): Promise<ContactResponse> {
    const updateContact = await Validation.validate(
      ContactValidation.UPDATE,
      request
    );
    await this.checkContactMustExist(user.username, updateContact.id);
    const contact = await prismaClient.contact.update({
      where: {
        id: updateContact.id,
        username: user.username,
      },
      data: updateContact,
    });
    return toContactResponse(contact);
  }

  static async remove(user: User, id: number): Promise<ContactResponse> {
    await this.checkContactMustExist(user.username, id);

    const contact = await prismaClient.contact.delete({
      where: {
        id: id,
        username: user.username,
      },
    });

    return toContactResponse(contact);
  }

  static async search(
    user: User,
    request: SearchContactRequest
  ): Promise<PageAble<ContactResponse>> {
    const searchContact = Validation.validate(
      ContactValidation.SEARCH,
      request
    );
    const skip = (searchContact.page - 1) * searchContact.size;

    let filters = [];

    //if name is exist
    if (searchContact.name) {
      filters.push({
        OR: [
          {
            first_name: {
              contains: searchContact.name,
            },
          },
          {
            last_name: {
              contains: searchContact.name,
            },
          },
        ],
      });
    }
    //if email is exist
    if (searchContact.email) {
      filters.push({
        email: {
          contains: searchContact.email,
        },
      });
    }
    //if phone is exist
    if (searchContact.phone) {
      filters.push({
        phone: {
          contains: searchContact.phone,
        },
      });
    }

    const contact = await prismaClient.contact.findMany({
      where: {
        username: user.username,
        AND: filters,
      },
      take: searchContact.size,
      skip: skip,
    });

    const total = await prismaClient.contact.count({
      where: {
        username: user.username,
        AND: filters,
      },
    });

    return {
      data: contact.map((contacts) => toContactResponse(contacts)),
      paging: {
        current_page: searchContact.page,
        total_page: Math.ceil(total / searchContact.size),
        size: searchContact.size,
      },
    };
  }
}
