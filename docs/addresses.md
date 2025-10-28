# Address spec API

## Create address API

```http
End Point : POST /api/contacts/:contactId/addresses
```

Header :

- Authorization : Token

Request Body :

```json
{
  "street": "jalan apa",
  "city": "kota apa",
  "province": "provinsi apa",
  "country": "negara apa",
  "postal_code": "kode pos nya berapa"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "jalan apa",
    "city": "kota apa",
    "province": "provinsi apa",
    "country": "negara apa",
    "postal_code": "kode pos nya berapa"
  }
}
```

Response Body Error :

```json
{
  "errors": "Country is require"
}
```

## Update address API

```http
End Point : PUT /api/contacts/:contactId/addresses/:contactId
```

Header :

- Authorization : Token

Request Body :

```json
{
  "street": "jalan apa",
  "city": "kota apa",
  "province": "provinsi apa",
  "country": "negara apa",
  "postal_code": "kode pos nya berapa"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "jalan apa",
    "city": "kota apa",
    "province": "provinsi apa",
    "country": "negara apa",
    "postal_code": "kode pos nya berapa"
  }
}
```

Response Body Error :

```json
{
  "errors": "Country is require"
}
```

## Get address API

```http
End Point : GET /api/contacts/:contactId/addresses/:addressId
```

Header :

- Authorization : Token

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "street": "jalan apa",
    "city": "kota apa",
    "province": "provinsi apa",
    "country": "negara apa",
    "postal_code": "kode pos nya berapa"
  }
}
```

Response Body Error :

```json
{
  "errors": "Addresses is not found"
}
```

## List address API

```http
End Point : GET /api/contacts/:contactId/addresses
```

Header :

- Authorization : Token

Response Body Success :

```json
{
  "data": [
    {
      "id": 1,
      "street": "jalan apa",
      "city": "kota apa",
      "province": "provinsi apa",
      "country": "negara apa",
      "postal_code": "kode pos nya berapa"
    },
    {
      "id": 2,
      "street": "jalan apa",
      "city": "kota apa",
      "province": "provinsi apa",
      "country": "negara apa",
      "postal_code": "kode pos nya berapa"
    }
  ]
}
```

Response Body Error :

```json
{
    "errors" : "Addresses is not found!"
}
```

## Delete address API

```http
End Point : DELETE /api/contacts/:contactId/addresses/:addressesId
```

Header :

- Authorization : Token

Response Body Success :

```json
{
    "data" : {
        "massage" : "delete addresses successfully! "
    }
}
```

Response Body Error :

```json
{
    "errors" : "Addresses is not found!"
}
```