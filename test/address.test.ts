import supertest from "supertest";
import { AddressTest, ContactTest, UserTest } from "./test-utils";
import { web } from "../src/application/web";
import { logger } from "../src/application/logging";

describe("POST /api/contacts/:contactId/addresses", () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await AddressTest.deleteAll();
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("should can create addresses", async () => {
    const test = await ContactTest.get()
    const response = await supertest(web)
      .post(`/api/contacts/${test.id}/addresses`)
      .set("token", "test")
      .send({
        street: "Jl.Test",
        city: "City Test",
        province: "Province Test",
        country: "Country Test",
        postal_code: "12345",
      });
    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.street).toBe("Jl.Test");
    expect(response.body.data.city).toBe("City Test");
    expect(response.body.data.province).toBe("Province Test");
    expect(response.body.data.country).toBe("Country Test");
    expect(response.body.data.postal_code).toBe("12345");
  });

  it("should rejected if data is invalid", async () => {
    const test = await ContactTest.get()
    const response = await supertest(web)
      .post(`/api/contacts/${test.id}/addresses`)
      .set("token", "test")
      .send({
        street: "",
        city: "",
        province: "",
        country: "",
        postal_code: "",
      });
    logger.debug(response.body);
    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });

  it("should rejected if contact is not found", async () => {
    const test = await ContactTest.get()
    const response = await supertest(web)
      .post(`/api/contacts/${test.id + 1}/addresses`)
      .set("token", "test")
      .send({
        street: "Jl.Test",
        city: "City Test",
        province: "Province Test",
        country: "Country Test",
        postal_code: "12345",
      });
    logger.debug(response.body);
    expect(response.status).toBe(404);
    expect(response.body.errors).toBeDefined();
  });

  it("should rejected if token is not match", async () => {
    const test = await ContactTest.get()
    const response = await supertest(web)
      .post(`/api/contacts/${test.id}/addresses`)
      .set("token", "salah")
      .send({
        street: "Jl.Test",
        city: "City Test",
        province: "Province Test",
        country: "Country Test",
        postal_code: "12345",
      });
    logger.debug(response.body);
    expect(response.status).toBe(401);
    expect(response.body.errors).toBeDefined();
  });
});
