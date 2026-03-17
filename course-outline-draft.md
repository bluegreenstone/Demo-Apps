# Curriculum Outline

From Idea to App (FITA) is the next step of the journey for non-developers to become builders \- and expand on the skills learned in the Build with Andrew course. Learners will develop more complex apps and deploy them, using agentic coding tools provided by [DL.AI](http://DL.AI). They will learn basic skills in iterating and building out more features, and understand concepts such as using APIs, implementing persistence, security, and cost considerations.

## Target Audience & Prerequisites

The course is relevant to a wide variety of learners, including hobbyists, PMs, and others wanting to build apps for their professional and personal interests. This will be a project based learning experience where every lesson is associated with a project and allow the learner to build extensively throughout the course. Learners are not expected to have experience with coding. Minimal experience with general purpose AI clients like ChatGPT, Gemini, Claude, etc. will be helpful.

## Learning Outcomes

* Learners will be able to plan and build basic web apps  
* Learners will be able to get unstuck while building  
* Learners will understand costs, tradeoffs, and security considerations when building  
* Learners will have a high level understanding of concepts like building loops, persistence, and APIs

## Apps to build (options)

Apps should be useful and help solve a problem or have high entertainment value. Multiple options on how to include them. Maximally: every video has an app to build, every few videos, every module, etc.

* Game- (E.g., breakout, touch typing)  
* Language learning app  
* Flashcards  
* Recipe/Meal prep app  
* Calculator/Unit converter   
* Bill splitting app  
* Subscription tracker  
* Reminder app (medication, water, etc.)  
* Sleep pattern app  
* Pomodoro timer with logger  
* To-do list  
* Color palette generator  
* Gift idea tracker (build off the birthday card theme)  
* Recommendation log (books, movies, restaurants, etc. easy to bring in personal interest)  
* Word of the day app  
* Metronome app  
* Drawing app  
* Trivia Game App (Free Trivia API: [https://opentdb.com/api\_config.php](https://opentdb.com/api_config.php))  
* Journal App (Free Quote API: [https://github.com/Musheer360/QuoteSlate](https://github.com/Musheer360/QuoteSlate))

## Course Outline

### Module 1: Planning your app (Touch typing)

**Video 1: From idea to plan (Lightweight Recap of BWA)**

* Going straight into prompting can lead to a mess and poor choices. Reiterate BWA: Goal, input, output, layout, features  
  * Example of vague vs. structured prompt. Show difference.  
  * Rely on AI expertise to help get your plan ready  
  * What is a feature? Definition: Functionality of the app  
  * Reviewing the output- Does it match the intent of the document? Test it out, prompt again. (Prompt → Review/Test → Prompt)  
  * Focus on big stuff first vs. little stuff. You can return later for the small stuff. Find the right good enough moment  
    * E.g., button not doing what it’s supposed to do (functional) vs. I want to make it have a retro-future style (cosmetic)

  **Video 2: Scoping**

  * Building too much at once is hard for coding apps. Scope creep. I.e., “My note-taking app now has a social feed???”  
  * Think in MVP terms to start  
  * Make a feature app then descope to the MVP  
  * Understand cosmetic vs. functional difference- For complex apps building functionality can be more difficult than cosmetic changes.  
  * Think in phases so you (and the AI coding agent) doesn’t get overwhelmed

  **Video 3: Structuring your project**

  * What is a spec?  
  * Lean into AI expertise- “I want to save these flashcards so they’re always available. What is the easiest way to do that?” If you don’t understand, ask.  
  * Ask for a testing sequence for each phase  
  * Scoping in the moment- When you find a feature can be removed/added after reviewing.

**Video 4: Saving your work, Github (?)**

* Why save between big changes?- As your app gets more complex, new changes might break it or you may not like it.  
  * Introduce GitHub as the place to save code  
  * Build the saving habit- “It’s working well here. Save it\!”

* **Video 5: When things break**  
  * Three levels: cosmetic, functional, catastrophic  
    * Cosmetic: Describe what you see and what you want it to look like, paste errors  
    * Functional: Describe what it does and what you want it to do, paste errors  
    * Catastrophic: Everything’s gone/broken- roll back  
  * Context rot- As the chat progresses, it keeps all those details, even when they’re no longer relevant. It’s important to start new chats when moving on to new things so the coding agent doesn’t get confused. The signs: contradictions in LLM responses, features disappearing, responses looking “off”.  
  * After 5-6 rounds with agentic coder and it still doesn’t work, go back to chatting and work it out there and come back with a new plan

    **Assessments**  
  * Quiz  
  * Build your own:

Project options: Touch typing, Unit converter, To-do app, Flashcards, Bill splitting app

### Module 2: Persistence (Sleep tracker)

* **Video 1: Why your app forgets everything**  
  * Problem: persistence not inherent, you refresh and the data is gone. Why? Introduce persistence  
  * Introduce types: localStorage, JSON/lightweight, full database  
  * Browser saves data on your device  
  * When to use it?  
    * Single user apps, single device  
  * How to do it?  
    * “Save the flashcards using localStorage so they persist between sessions”

* **Video 2: JSON/lightweight**  
  * Not tied to your browser  
  * When to use it?  
    * Want the app to save data and the data to be usable everywhere the app is run  
  * How to do it?  
    * “Save the flashcards using a JSON file that gets updated every time a new card is added”

    

* **Video 3: Full database**  
  * A spreadsheet with your data  
  * When to use it?  
  *  Complex apps that require the ability to create user accounts and/or share important data  
  * How can an LLM help?  
  * “Create a Supabase database that is securely configured to read/write”  
  * Tradeoff: More powerful, but much more complex, lots of breaking points, usually costs money, security is incredibly important (if someone accesses your database, they could read sensitive information or even change it\!)  
      
    

Project options: Sleep pattern app

### Module 3: APIs (Trivia Game App)

* **Video 1: What’s an API?**  
  * Apps talking to other services to get external information  
  * Why? Some information you may want to use with your app is stuff that is not feasible for you to collect yourself and update all the time.  
    * Examples: weather services, book information, nutrition facts, LLMs, up-to-date information like news headlines, currency rates, etc.

* **Video 2: Free vs. paid**  
  * Free: Lots of useful free APIs that your coding agent can integrate into your app  
  * Paid: Require you to attach a credit card and often pay by usage.  
  * API keys are the password that allows you to use the service. Security: Keeping this secret and working with the LLM to keep this key secret. If someone gets access to it, it’s like giving them access to your credit card. Always set limits on spending and alerts if using paid API services.  
    

* **Video 3: Adding an API**  
  * Ask LLM for APIs and look to see if they are useful for you. LLMs often know a lot of APIs to help add functionality.  
    * Example, “Find a free weather API to show today’s forecast for the user’s city”  
  * Test it  
  * Common problems: API updates, rate limits, data format, API going down  
  * Recognizing when it’s the API and not the app itself

* **Video 4: Adding AI features to app**  
  * Using an LLM API- Opens up powerful capabilities of summarizing, generating, classifying, etc.  
  * Difference between LLM for building and LLM as a feature  
  * Security: Prompt injection, API key storage (reiterate point about API key safety), guardrails

* **Video 5: Conclusion- Where to go next?**  
  * What’s the next level?  
  * When did I hit the ceiling and when to bring in a developer  
    * E.g., want to add in payment processing  
  * You’re a builder now. Share your projects on DL.AI/Twitter/LinkedIn, etc.

Project options: Trivia Game App, Language learning app

**Assessments**

* Quiz  
  * Build your own: Journal App (Free Quote API: [https://github.com/Musheer360/QuoteSlate](https://github.com/Musheer360/QuoteSlate))

Notes:

* Conceptual- what is deployment?   
* Too many examples, maybe 2-3 projects per module  
* Jazz up module 1  
* Github too much. Use versioning  
* Next steps:  
  * Examples- Make apps.

### Throughline Project

**Flashcards App** (Example [here](https://flashcards-tests.onrender.com/), deployed on Render)

### Capstone Project

**Language learning app**

* Add LLM connection to lookup vocabulary and examples (simpler)   
* Add LLM connection to give 5 new words per language, per day?

### App examples:

Here are the github links to the folder apps (from Magui). 

* [Unit converter App](https://github.com/mbouza-dlai/FITA-app-demos/tree/main/unit-converter)  
* [To-Do App](https://github.com/mbouza-dlai/FITA-app-demos/tree/main/to-do-app)  
* Flashcards app \- inside each folder there’s a tests.md file with a testing plan for each (new) feature  
  * [V1 (more simple)](https://github.com/mbouza-dlai/FITA-app-demos/tree/main/flashcards-app/v1)  
    **Note**: the LLM added local persistence without me asking for it \- is this something we want to address somehow?  
  * [V2 (added features)](https://github.com/mbouza-dlai/FITA-app-demos/tree/main/flashcards-app/v2)  
  * [V3 (with LLM generated cards)](https://github.com/mbouza-dlai/FITA-app-demos/tree/main/flashcards-app/v3-withLLM) \- needs npm install/npm run  
  * [V0 (with LLM generated cards \- Deployed on Render \- this is an older version)](https://flashcards-tests.onrender.com/)  
* [Reminder App](https://github.com/mbouza-dlai/FITA-app-demos/tree/main/remainder-app)  
* [Trivia arcade game](https://arcade-quest-challenge.lovable.app) \- (not finished but ran out of credits)  
  * API connection   
  * localStorage  
  * Published (and built) using Lovable  
  * TODO (ran out of credits):  
    * Ask to have the double points lees frequent and to add more questions dynamically according to this logic: If 3 out of the 5 original questions are correct you level up and get 5 more, and repeat the process until the player has less than 3 correct answers in the batch of 5\.   
    * Run steps 7-8 form my chatgpt conv.   
* [Language learning app with LLM to search for Vocab](https://fita-app-demos--magdalenabouza.replit.app/language-learning/).   
  * General structure done with copilot  
  * LLM addition and final UI changes done with replit  
* All examples (except the trivia game) can be found [here](https://fita-app-demos--magdalenabouza.replit.app/) (published using replit)

	

### Proposed Learning Experience

Modules:

* Modular  
* One project per module  
* Modules are short builds  
* General lesson sequence: Show built project first → Lesson → Show instructor doing task → You do it\!

Videos:

* More interesting shots  
* More casual with a “I’m in the room working on this with you feeling”  
* Punchy intros

Medium:

* Lovable.dev  
* [Replit.com](http://Replit.com)  
* In-house