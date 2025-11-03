import supertest from "supertest";
import { ContactTest, UserTest } from "./test-utils";
import { web } from "../src/application/web";
import { logger } from "../src/application/logging";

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
