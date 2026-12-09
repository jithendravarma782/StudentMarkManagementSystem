# StudentMarkManagementSystem


# Student Mark Management System

🚀 **Live Demo:** [Click here to open the application](https://studentmarkmanagementsystem.onrender.com/)

# Student Mark Management System

A full-stack mini project implemented according to the supplied Student Mark Management System specifications: Spring Boot REST API, Spring Data JPA, MySQL, and a Bootstrap 5 + Vanilla JavaScript frontend served from `src/main/resources/static/`.

## 1. Requirements
- Java 17 or later (JDK)
- Maven 3.6+ (or use Eclipse's embedded Maven)
- MySQL 8.x
- Eclipse IDE with Spring Tools (optional)
- Internet connection on first run to load Bootstrap CSS from its CDN

## 2. Database setup
1. Start MySQL Server / MySQL 8.0 Command Line Client.
2. Open the SQL script `database/student_mark_db.sql` in MySQL Workbench or execute it in the MySQL client.
3. The application can create the database automatically, but the SQL script creates the expected schema and includes optional demo records.
4. Set your MySQL password in an environment variable named `DB_PASSWORD`, or edit `spring.datasource.password` in `src/main/resources/application.properties` for local lab use. Do not commit a real password to a public GitHub repository.

Example Windows PowerShell (only for the current terminal session):
```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

## 3. Run in Eclipse
1. Extract the ZIP file.
2. Open Eclipse → File → Import → Maven → Existing Maven Projects.
3. Select the extracted `StudentMarkManagementSystem` folder and ensure `pom.xml` is selected.
4. Click Finish and wait for Maven dependencies to download.
5. Open `StudentMarkManagementApplication.java`.
6. Right-click → Run As → Java Application (or Spring Boot App).
7. Confirm the console shows that Tomcat started on port 8080 and the application started successfully.
8. Open `http://localhost:8080` in Chrome.

## 4. Run from terminal
From the project root:
```bash
mvn spring-boot:run
```
Or package and run:
```bash
mvn clean package
java -jar target/student-mark-management-system-1.0.0.jar
```

## 5. Use the application
- Add a student name, subject, marks from 0 to 100, and exam date.
- Click Save Record. The record is persisted in MySQL.
- Use Edit to load a record into the form, then Update Record.
- Use Delete and confirm the prompt to remove a record.
- Use Minimum Marks, Subject, and Top Scorers controls to run the required reports.
- Pass is shown for marks 35–74, Distinction for 75–100, and Fail below 35. These are UI display bands; the required backend validation is 0–100.

## 6. Project structure
```text
StudentMarkManagementSystem/
├── pom.xml
├── README.md
├── database/student_mark_db.sql
├── docs/API_DOCUMENTATION.md
└── src/main/
    ├── java/com/studentmarks/management/
    │   ├── StudentMarkManagementApplication.java
    │   ├── controller/MarkController.java
    │   ├── dto/StudentMarkDTO.java
    │   ├── entity/StudentMark.java
    │   ├── exception/GlobalExceptionHandler.java
    │   ├── exception/ResourceNotFoundException.java
    │   ├── repository/MarkRepository.java
    │   └── service/MarkService.java
    │       service/impl/MarkServiceImpl.java
    └── resources/
        ├── application.properties
        └── static/{index.html,css/style.css,js/app.js}
```

## 7. Four-layer architecture
1. Presentation: `MarkController` accepts REST requests and returns HTTP status codes.
2. Business logic: `MarkService` and `MarkServiceImpl` perform CRUD and report operations.
3. Persistence: `MarkRepository` extends `JpaRepository` and provides the required derived queries.
4. Database: MySQL table `StudentMarks` stores persistent student marks.

## 8. Important notes
- The API is `/api/v1/marks` exactly as specified.
- POST returns 201, GET/PUT return 200, DELETE returns 204.
- The frontend handles 204 No Content without trying to parse an empty JSON response.
- Report query strings are encoded using `URLSearchParams`.
- `ddl-auto=update` creates/updates the entity table at startup. For production, use versioned database migrations instead.
- Do not expose database credentials in a public repository. Use environment variables before publishing to GitHub.




#IMAGES
[DASHBOARD DETAILS]
<img width="1920" height="1200" alt="DASHBOARD DETAILS" src="https://github.com/user-attachments/assets/1c943f29-45c7-4acc-bd54-b0f7fab8bb66" />

[ADD DETAILS]
<img width="1920" height="1200" alt="ADD DETAILS" src="https://github.com/user-attachments/assets/7acabd26-ab3d-45c9-aee1-9c74bbba32f7" />

[EDIT DETAILS]
<img width="1920" height="1200" alt="EDIT DETAILS" src="https://github.com/user-attachments/assets/948be3c4-5034-4d50-94cb-02652a456ff1" />

[DELETE DETAILS]
<img width="1920" height="1200" alt="DELETE PRODUCT" src="https://github.com/user-attachments/assets/869840f7-4d32-4de9-90b9-286236d640b8" />

