# Virtual Tailor

This is a modern web application designed to provide an intelligent "virtual try-on" experience. Users can upload a photo of themselves and a separate image of a clothing item. The application then uses AI to generate a new image that realistically shows the user wearing that piece of clothing.

This project was built in Firebase Studio.

---

## Technology Stack

This project is built with a modern, robust, and scalable tech stack:

*   **Framework**: [Next.js](https://nextjs.org/) (using the App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **UI Library**: [React](https://reactjs.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first styling.
*   **UI Components**: [shadcn/ui](https://ui.shadcn.com/) for a set of beautifully designed and accessible components built on top of Radix UI.
*   **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit) (from Google) to structure and manage the backend AI flows.
*   **AI Model**: **`googleai/gemini-2.0-flash-preview-image-generation`**. This is a multimodal model from Google that generates new images from a combination of text and image inputs.

---

## Running the Project on Your Personal Laptop

Follow these steps to get the project running locally on your machine.

### Prerequisites

*   [Node.js](https://nodejs.org/) (version 18 or later is recommended)
*   [npm](https://www.npmjs.com/) (which comes with Node.js)
*   A **Google AI API Key**. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Step 1: Install Dependencies

First, open your project terminal and install all the necessary packages defined in `package.json`.

```bash
npm install
```

### Step 2: Set Up Environment Variables

The application needs your Google AI API key to function.

1.  Create a new file named `.env` in the root directory of your project.
2.  Add the following line to the `.env` file, replacing `your_actual_api_key_here` with your real API key:

```env
GEMINI_API_KEY="your_actual_api_key_here"
```

*Note: The `.env` file is used for secrets and should not be committed to version control.*

### Step 3: Run the Development Server

Once the dependencies are installed and your environment variable is set, you can start the Next.js development server.

```bash
npm run dev
```

This command will start the application. By default, it will be available at:

**http://localhost:9002**

You can now open this URL in your web browser to see the Virtual Tailor application running! Any changes you make to the code will be automatically reloaded on the page.