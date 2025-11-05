import { Contact, User } from "@prisma/client";
import { prismaClient } from "../src/application/database";
import bcrypt from "bcrypt";

export class UserTest {
  static async delete() {
    await prismaClient.user.deleteMany({
      where: {
        username: "test",
      },
    });
  }

  static async create() {
    await prismaClient.user.create({
      data: {
        username: "test",
        name: "test",
        password: await bcrypt.hash("test", 10),
        token: "test",
      },
    });
  }

  static async get(): Promise<User> {
    const user = await prismaClient.user.findFirst({
      where: {
        username: "test",
      },
    });

    if (!user) {
      throw new Error("User is not found");
    }

    return user;
  }
}

export class ContactTest {
  static async deleteAll() {
    await prismaClient.contact.deleteMany({
      where: {
        username: "test",
      },
    });
  }

  static async create() {
    await prismaClient.contact.create({
      data: {
        username: `test`,
        first_name: `test`,
        last_name: `test`,
        email: `test@example.com`,
        phone: `0987654321`,
      },
    });
  }

  static async get(): Promise<Contact> {
    const contact = await prismaClient.contact.findFirst({
      where: {
        username: "test"
      }
    })

    if(!contact) {
      throw new Error("contact is not found!")
    }

    return contact;
  }

  static async createManyContact() {
  const contacts = Array.from({ length: 15 }, (_, i) => ({
    username: `test`,
    first_name: `test ${i}`,
    last_name: `test ${i}`,
    email: `test${i}@example.com`,
    phone: `0987654321${i}`,
  }));

  await prismaClient.contact.createMany({
    data: contacts,
    skipDuplicates: true
  });
}

}

export class AddressTest{
  static async deleteAll() {
    await prismaClient.address.deleteMany({
      where: {
        contact: {
          username: "test"
        }
      }
    })
  }
}
