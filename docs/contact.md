# Contact API Spec

## Create Contact API

```http
End Point : POST api/contacts
```

Header :

- Authorization

Request Body :

```json
{
  "first_name": "Muhh",
  "last_name": "Dipzz",
  "email": "Dipzz@example.com",
  "phone": "12312312"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "first_name": "Muhh",
    "last_name": "Dipzz",
    "email": "Dipzz@example.com",
    "phone": "12312312"
  }
}
```

Response Body Error :

```json
{
  "errors": "Email already used by other contacts"
}
```

## Update Contact API

```http
End Point : PUT api/contacts/:id
```

Header :

- Authorization

Request Body :

```json
{
  "first_name": "Muhh",
  "last_name": "Dipzz",
  "email": "Dipzz@example.com",
  "phone": "12312312"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "first_name": "Muhh",
    "last_name": "Dipzz",
    "email": "Dipzz@example.com",
    "phone": "12312312"
  }
}
```

Response Body Error :

```json
{
  "errors": "Email is not valid format"
}
```

## Get Contact API

```http
End Point : GET api/contacts/:id
```

Header :

- Authorization

Response Body Success :

```json
{
  "id": 1,
  "first_name": "Muhh",
  "last_name": "Dipzz",
  "email": "Dipzz@example.com",
  "phone": "12312312"
}
```

Response Body Error :

```json
{
  "errors": "Contact is not found"
}
```

## Search Contact API

```http
End Point : POST api/contacts
```

Header :

- Authorization

Query params :

- name : Search first_name or last_name using like, optional
- email : Search email using like, optional
- phone : Search phone using like, optional
- page : Number of page, default 1
- size : Size per page, default 10

Response Body Success :

```json
{
  "data": [
    {
      "id": 1,
      "first_name": "Muhh",
      "last_name": "Dipzz",
      "email": "Dipzz@example.com",
      "phone": "12312312"
    },
    {
      "id": 2,
      "first_name": "Muhh",
      "last_name": "Dipzz",
      "email": "Dipzz@example.com",
      "phone": "12312312"
    },
    "paging" : {
        "page" : 1,
        "total_page" : 3,
        "total_item" : 30
    }
  ]
}
```

Response Body Error :

```json
{
  "errors": "Contacts is not found!"
}
```

## Delete Contact API

```http
End Point : DELETE api/contacts/:contactId
```

Header :

- Authorization

Response Body Success :

```json
{
  "data": {
    "massage": "Contacts successfully to delete"
  }
}
```

Response Body Error :

```json
{
  "errors": "Contacts is not found"
}
```