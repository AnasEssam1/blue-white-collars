## 2. Use Cases

### Use Case 1: Worker Registration via WhatsApp

* **Actor:** Worker (User)
* **Preconditions:** The worker owns a smartphone with an active WhatsApp account.
* **Main Flow:**
  1. The worker sends a greeting message to the official bot number on WhatsApp.
  2. The system prompts the worker to record a short voice note (or send a text message) stating their name, trade/profession, and years of experience.
  3. The AI engine transcribes the audio into text and extracts key structured attributes (e.g., *"Plumber, 5 years, Ismailia"*).
  4. The bot requests a photo of the worker's National ID or a verified phone number for identity verification.
  5. The profile is automatically saved to the database, and the system sends a confirmation message: *"You have been successfully registered."*

---

### Use Case 2: Employer Search & Hire

* **Actor:** Recruiter / HR Manager
* **Preconditions:** The employer is logged in with an active corporate account on the BWCR platform.
* **Main Flow:**
  1. The employer opens the dashboard and navigates to the **"Find Workers"** page.
  2. The employer applies search filters: **Trade** = *"Electrician"*, **Location** = *"Ismailia"*.
  3. The system displays a list of matching workers along with their trust scores and previous ratings.
  4. The employer clicks **"Contact Now"** to reveal the worker's phone number or initiate a direct chat.