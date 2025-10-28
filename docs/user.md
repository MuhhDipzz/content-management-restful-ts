# User API Spec

## Register User API

```http
End point : POST /api/users
```

Request Body :

```json
{
  "username": "MuhhDipzz",
  "password": "rahasia",
  "name": "Muhhdipzz"
}
```

Response Body Success :

```json
{
  "data": {
    "username": "MuhhDipzz",
    "name": "Muhhdipzz"
  }
}
```

Response Body Error :

```json
{
  "errors": "Username Already Registered"
}
```

## Login User API

```http
End Point : POST /api/users/login
```

Request Body : 

```json
{
  "username" : "Muhhdipzz",
  "password" : "rahasia"
}
```

Response Body Success : 

```json
{
    "data" : {
        "token" : "unique-token"
    }
}
```

Response Body Error : 

```json
{
    "errors" : "Username or password wrong"
}
```

## Update User API

```http
End Point : PATCH /api/users/current
```

Headers : 
 - Authorization : token

Request Body : 

```json
{
    "name" : "Dipzz", // opsional
    "password" : "new password" // opsional
}
```

Response Body Success : 

```json
{
    "data" : {
        "username" : "Muhhdipzz",
        "name" : "Dipzz"
    }
}
```

Response Body Error :

```json
{
    "errors" : "Name length max 100"
}
```

## Get User API
```http
End Point : PATCH /api/users/current
```

Headers : 
 - Authorization : token

Response Body Success : 
```json
{
    "data" : {
        "username" : "Muhhdipzz",
        "name" : "Dipzz"
    }
}
```

Response Body Error : 

```json 
{
    "errors" : "Unauthorized"
}
```


## Logout User API

```http
End Point : DELETE /api/users/logout
```

Headers : 
 - Authorization : token

Response Body Success : 

```json 
{
    "data" : {
        "massage" : "berhasil untuk logout!"
    }
}
```

Response Body Error : 

```json 
{
    "errors" : "Unauthorized"
}
```