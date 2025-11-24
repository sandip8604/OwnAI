# Node.js Assessment Project
In this Project i Am use sqlite for database

## Install
npm install

## Run
npm start

## APIs

POST /api/auth/register
POST /api/auth/login
GET /api/users  (Admin only, supports ?search=&country=)
GET /api/users/:id (Admin is access any user, Staff access only own profile)

## test Api

Register         =>    http://localhost:5003/api/auth/register
Login            =>    http://localhost:5003/api/auth/login
userList         =>    http://localhost:5003/api/users
serch(Name)      =>    http://localhost:5003/api/users?search=john
serch(Email)     =>    http://localhost:5003/api/users?search=san@gmail.com
serch(Country)   =>    http://localhost:5003/api/users?country=India
userDetail       =>    http://localhost:5003/api/users/2 
