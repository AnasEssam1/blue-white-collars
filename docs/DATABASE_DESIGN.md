## 3. Database Design (Schema Design - PostgreSQL / SQL)

Below is the initial relational database schema design for the core tables of the **BWCR** platform.

### Tables & Relationships

#### 1. Table: `workers` (Workers Data)

| Column Name | Data Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `UUID / INT` | `PRIMARY KEY`, `AUTO_INCREMENT` |
| `full_name` | `VARCHAR(100)` | `NOT NULL` |
| `phone_number` | `VARCHAR(20)` | `UNIQUE`, `NOT NULL` (WhatsApp ID) |
| `trade` | `VARCHAR(50)` | `NOT NULL` (e.g., Plumber, Carpenter, Electrician) |
| `experience_years` | `INT` | `NOT NULL` |
| `location_city` | `VARCHAR(50)` | `DEFAULT 'Ismailia'` |
| `location_area` | `VARCHAR(100)` | e.g., Ard El Gameyat |
| `verification_status` | `ENUM` | `'pending'`, `'verified'`, `'rejected'` |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` |

#### 2. Table: `employers` (Companies & Employers Data)

| Column Name | Data Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `UUID / INT` | `PRIMARY KEY`, `AUTO_INCREMENT` |
| `company_name` | `VARCHAR(150)` | `NOT NULL` |
| `hr_contact_name` | `VARCHAR(100)` | `NOT NULL` |
| `phone_number` | `VARCHAR(20)` | `UNIQUE`, `NOT NULL` |
| `email` | `VARCHAR(100)` | `UNIQUE` |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` |

#### 3. Table: `interactions` / `job_requests` (Contact & Request Logs)

| Column Name | Data Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `UUID / INT` | `PRIMARY KEY`, `AUTO_INCREMENT` |
| `employer_id` | `INT` | `FOREIGN KEY` references `employers(id)` |
| `worker_id` | `INT` | `FOREIGN KEY` references `workers(id)` |
| `status` | `ENUM` | `'contacted'`, `'interviewed'`, `'hired'` |
| `notes` | `TEXT` | HR manager notes |
| `updated_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` |