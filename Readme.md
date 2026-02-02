User Authentication and Authorization with Bearer Token is used to create API endpoints for user registration and login. In this application, the user password is securely encoded, and a valid token is generated during login. Using this token, the user is authenticated and authorized to access their profile information.

App folder structure:
1. models - schema of the user info to be et and stored in database (username, email, password, timestamps)
2. controllers - consists functions to handle user registration, login and getting the profile of the user based on token

   Register:Checks all the provided fields and verifies whether the user already exists. If the user does not exist, the registration is completed by hashing the user-provided password using bcrypt and storing it securely in the database.
   Login: Check the users email and password. If exists the user data from database is obtained by their email,password in db is compared with inserted passord, If true a token is provided with expiring time of 1hr
   Profile:get the profile of the user using the bearer token provided
3. middlewares - this validates the user authetication  and helps to get the profile of the user in get request
4. routes - manages the url requests to perform the functions required for registration, login, getProfile of the user along with respective middlewares
5. app.js -  handles express configuration and api endpoints
6. server.js - handles server starting and its the entrypoint of the app 


Working in postman and MongoDb:
POST: localhost:8000/api/auth/register- create the user data in db and provies user detail as response
POST :localhost:8000/api/auth/login - by providing email and password it checks user exists or not and gives the bearer token as response
GET: localhost:8000/api/auth/profile - in authentication by providing the bearer token of the respective user we can get their info as response