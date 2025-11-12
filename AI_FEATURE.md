# AI Card Generation Feature

This document describes the AI-powered prompt generation feature added to IKanban.

## Overview

Each card on the kanban board now has an AI button that uses the OpenAI API to generate a detailed development prompt based on the card's title. This prompt can be used with Claude Code or other AI coding assistants to implement the feature described in the card.

## Setup

### 1. Install Dependencies

The OpenAI SDK has been added to the project:

```bash
npm install openai --legacy-peer-deps
```

### 2. Configure OpenAI API Key

1. Get your OpenAI API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

2. Open the `.env.local` file in the root directory

3. Replace `your-api-key-here` with your actual OpenAI API key:

```bash
OPENAI_API_KEY=sk-your-actual-api-key-here
```

⚠️ **Important**: Never commit your `.env.local` file to version control. It's already in `.gitignore`.

### 3. Restart the Development Server

If the server is running, restart it to load the new environment variables:

```bash
npm run dev
```

## Usage

1. **Hover over any card** on your kanban board

2. **Click the AI button** (purple sparkle icon) that appears next to the Edit button

3. **Wait for generation** - The button will show "AI..." while generating

4. **View the result** - The generated prompt will be saved to the card's description field

5. **Copy and use** - Open the card to see the full generated prompt, then copy it to use with Claude Code or another AI assistant

## How It Works

1. When you click the AI button, the card's title is sent to the OpenAI API

2. The API uses GPT-4o-mini to generate a comprehensive development prompt that includes:
   - Clear description of what needs to be built
   - Key requirements and functionality
   - Technical considerations
   - Suggested approach or architecture
   - Important edge cases to consider

3. The generated prompt is automatically saved to the card's description

4. You can then use this prompt with Claude Code to implement the feature

## Example

**Card Title:** "User authentication system"

**Generated Prompt:** (will include detailed requirements, technical considerations, implementation steps, etc.)

## API Endpoint

The feature uses a Next.js API route at `/api/generate-prompt`:

- **Method:** POST
- **Body:** `{ "title": "card title" }`
- **Response:** `{ "prompt": "generated prompt text" }`

## Troubleshooting

### "OpenAI API key not configured" error

- Make sure you've added your API key to `.env.local`
- Restart the development server after adding the key

### API errors

- Check that your OpenAI API key is valid
- Ensure you have credits available in your OpenAI account
- Check the browser console for detailed error messages

### Button not appearing

- Make sure you're hovering over the card
- The button only appears on hover to keep the UI clean

## Cost Considerations

This feature uses OpenAI's GPT-4o-mini model, which is cost-effective:
- Approximately $0.00015 per request for a typical card title
- Monitor your usage at [https://platform.openai.com/usage](https://platform.openai.com/usage)
