import supertest from "supertest";
import { ContactTest, UserTest } from "./test-utils";
import { web } from "../src/application/web";
import { logger } from "../src/application/logging";
import { email } from "zod/v4";

describe("POST api/contacts", () => {
  beforeEach(async () => {
    await UserTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("Should can create contact", async () => {
    const response = await supertest(web)
      .post("/api/contacts")
      .set("token", "test")
      .send({
        first_name: "test",
        last_name: "test",
        email: "test@example.com",
        phone: "0987654321",
      });

    logger.info(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.first_name).toBe("test");
    expect(response.body.data.last_name).toBe("test");
    expect(response.body.data.email).toBe("test@example.com");
    expect(response.body.data.phone).toBe("0987654321");
  });

  it("Should rejected if data is in valid", async () => {
    const response = await supertest(web)
      .post("/api/contacts")
      .set("token", "test")
      .send({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
      });

    logger.info(response.body);
    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });

  it("Should rejected if token is not match", async () => {
    const response = await supertest(web)
      .post("/api/contacts")
      .set("token", "salah")
      .send({
        first_name: "test",
        last_name: "test",
        email: "test@example.com",
        phone: "0987654321",
      });

    logger.info(response.body);
    expect(response.status).toBe(401);
    expect(response.body.errors).toBeDefined();
  });

  it("Should can create if just first_name", async () => {
    const response = await supertest(web)
      .post("/api/contacts")
      .set("token", "test")
      .send({
        first_name: "test",
      });

    logger.info(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.first_name).toBe("test");
  });
});

describe("GET api/contacts/:contactId", () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("should can get data contacts", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .get(`/api/contacts/${test.id}`)
      .set("token", "test");

    logger.info(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.first_name).toBe("test");
    expect(response.body.data.last_name).toBe("test");
    expect(response.body.data.email).toBe("test@example.com");
    expect(response.body.data.phone).toBe("0987654321");
  });

  it("should rejected if contact is not found", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .get(`/api/contacts/${test.id + 1}`)
      .set("token", "test");

    logger.info(response.body);
    expect(response.status).toBe(404);
    expect(response.body.errors).toBeDefined();
  });
});

describe("PUT api/contacts/:contactId", () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("should can update contact with first_name only", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .put(`/api/contacts/${test.id}`)
      .set("token", "test")
      .send({
        first_name: "test_user",
      });

    logger.info(response.body);

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.first_name).toBe("test_user");
  });

  it("should can update contact", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .put(`/api/contacts/${test.id}`)
      .set("token", "test")
      .send({
        first_name: "test_user",
        last_name: "test_user",
        email: "testuser@example.com",
        phone: "0987654321",
      });

    logger.debug(response.body);

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.first_name).toBe("test_user");
    expect(response.body.data.last_name).toBe("test_user");
    expect(response.body.data.email).toBe("testuser@example.com");
    expect(response.body.data.phone).toBe("0987654321");
  });

  it("should rejected if first_name not found", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .put(`/api/contacts/${test.id}`)
      .set("token", "test")
      .send({
        first_name: "",
        last_name: "test_user",
        email: "testuser@example.com",
        phone: "0987654321",
      });

    logger.debug(response.body);

    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });

  it("should rejected if token is not match", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .put(`/api/contacts/${test.id}`)
      .set("token", "salah")
      .send({
        first_name: "test_user",
        last_name: "test_user",
        email: "testuser@example.com",
        phone: "0987654321",
      });

    logger.debug(response.body);

    expect(response.status).toBe(401);
    expect(response.body.errors).toBeDefined();
  });

  it("should can rejected if data is invalid", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .put(`/api/contacts/${test.id}`)
      .set("token", "test")
      .send({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
      });

    logger.debug(response.body);

    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });

  it("should rejected if contact is not found", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .put(`/api/contacts/${test.id + 1}`)
      .set("token", "test")
      .send({
        first_name: "test_user",
        last_name: "test_user",
        email: "testuser@example.com",
        phone: "0987654321",
      });

    logger.debug(response.body);

    expect(response.status).toBe(404);
    expect(response.body.errors).toBeDefined();
  });
});

describe("DELETE api/contacts/:contactId", () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("should can remove contact", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .delete(`/api/contacts/${test.id}`)
      .set("token", "test");
    logger.debug(response.body);

    expect(response.status).toBe(200);
    expect(response.body.data.message).toBeDefined();
  });

  it("should rejected if contact is not found", async () => {
    const test = await ContactTest.get();
    const response = await supertest(web)
      .delete(`/api/contacts/${test.id + 1}`)
      .set("token", "test");
    logger.debug(response.body);

    expect(response.status).toBe(404);
    expect(response.body.errors).toBeDefined();
  });
});

describe("GET api/contacts", () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("should can to search contact", async () => {
    const response = await supertest(web)
      .get("/api/contacts")
      .set("token", "test");

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(10);
  });

  it("should can to search contact by name", async () => {
    const response = await supertest(web)
      .get("/api/contacts")
      .set("token", "test")
      .send({
        name: "es",
      });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(10);
  });

  it("should can to search contact by email", async () => {
    const response = await supertest(web)
      .get("/api/contacts")
      .set("token", "test")
      .send({
        email: ".com",
      });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(10);
  });

  it("should can to search contact by phone", async () => {
    const response = await supertest(web)
      .get("/api/contacts")
      .set("token", "test")
      .send({
        phone: "123",
      });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(1);
    expect(response.body.paging.size).toBe(10);
  });

  it("should can to search contact by name page 1 ", async () => {
    await ContactTest.createManyContact();
    const response = await supertest(web)
      .get("/api/contacts")
      .set("token", "test")
      .send({
        name: "test",
      });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(10);
    expect(response.body.paging.current_page).toBe(1);
    expect(response.body.paging.total_page).toBe(2);
    expect(response.body.paging.size).toBe(10);
  });

  it("should can to search contact by name page 2 ", async () => {
    await ContactTest.createManyContact();
    const response = await supertest(web)
      .get("/api/contacts")
      .query({
        page: 2
      })
      .set("token", "test")
      .send({
        name: "test",
      });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(6);
    expect(response.body.paging.current_page).toBe(2);
    expect(response.body.paging.total_page).toBe(2);
    expect(response.body.paging.size).toBe(10);
  });
});
