from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the local file
        page.goto(f"file://{os.path.abspath('index.html')}")

        # Screenshot of the main page with footer
        page.screenshot(path="jules-scratch/verification/01_main_page_with_footer.png")

        # --- Chatbot Verification ---
        # Click the chatbot button to open the window
        page.click("#chatbot-button")
        page.wait_for_selector("#chatbot-window:not(.hidden)")
        page.screenshot(path="jules-scratch/verification/02_chatbot_opened.png")

        # Type a message and send it
        page.fill("#chatbot-input", "Hello")
        page.click("#chatbot-send")
        # Wait for the bot's response to appear
        page.wait_for_selector(".bot-message")
        page.screenshot(path="jules-scratch/verification/03_chatbot_conversation.png")

        # --- Quiz Verification ---
        # 1. Login as a student
        page.reload()
        page.wait_for_selector("#auth-modal:not(.hidden)")
        page.fill("#login-email", "aman@student.com")
        page.fill("#login-password", "password") # Assuming a dummy password
        page.click("form#login-form button[type='submit']")

        # Wait for the dashboard to be visible
        page.wait_for_selector("#student-dashboard-page.active")

        # 2. Navigate to a course with a quiz from the dashboard
        page.screenshot(path="jules-scratch/verification/04_student_dashboard.png")

        # Find a course with a quiz and click on it
        page.wait_for_selector("#my-quizzes-list .p-3") # wait for a quiz card to render
        page.click("#my-quizzes-list button:first-child")

        # 3. Start and complete the quiz
        page.wait_for_selector("#quiz-page.active")
        page.screenshot(path="jules-scratch/verification/05_quiz_start.png")

        # Answer first question
        page.click('input[name="option"][value="4"]')
        page.click("#submit-answer")

        # Answer second question
        page.wait_for_selector('p:has-text("Question 2 of 2")')
        page.click('input[name="option"][value="5"]')
        page.click("#submit-answer")

        # 4. Screenshot the result
        page.wait_for_selector("h2:has-text('Quiz Completed!')")
        page.screenshot(path="jules-scratch/verification/06_quiz_result.png")

        browser.close()

if __name__ == "__main__":
    run()