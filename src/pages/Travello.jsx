import Img from '../components/Img.jsx';
import Callouts from '../components/Callouts.jsx';
import Nav from '../components/Nav.jsx';
import CaseTop from '../components/CaseTop.jsx';
import NextCase from '../components/NextCase.jsx';

export default function Travello() {
  return (
    <>
      <Nav emoji />
      <main>
        <CaseTop icon="travello/jRRcMtF5BPaNZ09S3v2qdRctY-max.png" tags={["Travel-tech", "Conversation-UX design"]} title="Travello - Your Virtual Travel Assistant" subtitle="A conversational assistant to help you book tickets and track your train, all via Whatsapp!">
          <div className="case-cover cover-mock mock-travello">
            <Img src="travello/rmeRilLSDw1Ql0xRkCYBrpeU-max.jpg" alt="The Travello assistant shown on two phones inside a train carriage." />
            <Img className="mock" src="travello/N1e1tACHz9gEzcv3i7vkK6E89LE-hd.png" alt="" />
            <Img className="mock" src="travello/TUJ6Lx7iWvwPn4a0znrZXqKCJxQ-hd.png" alt="" />
          </div>
        </CaseTop>
        <div className="case-wrap case-body">
          <h2>The problem</h2>
          <p>Planning a train journey in India still feels fragmented. While core tasks like booking, payments, and PNR tracking exist within a single app, users often rely on multiple platforms for things like food ordering, updates, and verification making the overall experience feel scattered and hard to manage under time and inconsistent network connectivity.</p>
          <p>What if all of this could happen in one simple WhatsApp chat? Imagine being able to</p>
          <div className="tiles">
            <div className="tile serif cream t1">
              <p>Book your train ticket 🎟️</p>
            </div>
            <div className="tile serif cream t2">
              <p>Check your PNR status 🔍</p>
            </div>
            <div className="tile serif cream t3">
              <p>Order food on the go. 🌮</p>
            </div>
            <div className="tile serif cream t4">
              <p>Track your train's current location 📍</p>
            </div>
          </div>
          <h2>Basics of conversation design</h2>
          <p>This was a case study made in 2022. With the advent of LLM's, conversation agents have been very spontaneous and can be catered to a variety of use cases with the addition of intents (ex: user_wants_to_book_ticket) and guardrails ( to keep the conversation centered on the main goals and not have users sidetrack.</p>
          <p>That said, the most effective chat experiences still rely on a balance combining rule-based systems with NLP to ensure both reliability and flexibility. The following principles guided my approach while designing the chat experience:</p>
          <div className="tiles">
            <div className="tile serif sky">
              <b>Close end loops</b>
              <p>Let the agent have the last word, so users are not in ambiguity about any action being needed from their end.</p>
            </div>
            <div className="tile serif sky">
              <b>Plan for failure states</b>
              <p>No Bot is PERFECT, so ensure you have a fail state when the bot fails to process something or suggest something else instead.</p>
            </div>
            <div className="tile serif sky">
              <b>Guide users with clear affordances</b>
              <p>Always present users with various options so that they know what the interface is capable of, especially at the introduction of the page.</p>
            </div>
            <div className="tile serif sky">
              <b>Enable re-engagement</b>
              <p>Life happens, so always ensure users have the option to continue from where they left off, restart the conversation or exit when needed.</p>
            </div>
            <div className="tile serif sky">
              <b>Design for constrained screen space</b>
              <p>When it comes to mobile , always be mindful of the real estate space and keeping word count in mind, so that you do not appear too wordy.</p>
            </div>
          </div>
          <h2>Analysis of Various Market Solutions</h2>
          <p>I tested out a few of the chatbots in the market like Yellow.ai and Expedia Bot and evaluated pros and cons of those chat experiences.</p>
          <div className="shots wide shot-figs">
            <figure>
              <Img src="travello/eCWuaXa7YUh2qfH7yCncv0bpI-hd.png" alt="Yellow.ai chatbot showing suggested questions." loading="lazy" />
              <figcaption>There are options regarding the kind of questions that can be asked to the customer, in case he/she is not sure how to get started.</figcaption>
            </figure>
            <figure>
              <Img src="travello/o3tYzzWyAKRh4ptxN1rIJgdzM-hd.png" alt="Yellow.ai chatbot repeatedly asking for a business email." loading="lazy" />
              <figcaption>The chat does not seem to have an exit strategy in place.</figcaption>
            </figure>
            <figure>
              <Img src="travello/wqP1sUcaKyRDRQYAulsg9kZiuc-hd.png" alt="Yellow.ai chatbot offering fallback suggestions." loading="lazy" />
              <figcaption>They provide suggestions in case the chat is not able to understand the user here.</figcaption>
            </figure>
          </div>
          <div className="shots wide shot-figs">
            <figure>
              <Img src="travello/A6jAyeCcigyiCfvVJ0DlEA4X2Qo-hd.png" alt="Chatbot stuck asking for an email ID." loading="lazy" />
              <figcaption>The internal conversation flow appears to be broken here, and the chat bot is stuck at expecting an email ID from the user here, instead of moving to another option.</figcaption>
            </figure>
            <figure>
              <Img src="travello/UGifVU1hiHdXDBtiJM5NiVOFso-hd.png" alt="Chatbot showing a fail-safe rephrase response." loading="lazy" />
              <figcaption>They have a fail safe response in place as well</figcaption>
            </figure>
            <figure>
              <Img src="travello/gsb8iR1O1p8q9MSa9Q9iaXoM-hd.png" alt="Chatbot offering a language selection." loading="lazy" />
              <figcaption>It is capable of changing the language as well</figcaption>
            </figure>
          </div>
          <div className="shots wide shot-figs">
            <figure>
              <Img src="travello/MbcY3YlI4CjQ29ejDULNdf7zzc-hd.png" alt="Expedia virtual agent conversation list." loading="lazy" />
              <figcaption>The language selection feature helps cater to a broader user base, adding inclusivity to the experience.</figcaption>
            </figure>
            <figure>
              <Img src="travello/NNPjK5dxnMjiubtUDzL1Cjc86zA-hd.png" alt="Expedia virtual agent asking for booking details." loading="lazy" />
              <figcaption>The bot persists on a specific output format but doesn't clarify why — it also needs to be open to natural language input.</figcaption>
            </figure>
            <figure>
              <Img src="travello/hN4XsotT0z5vQb8GBcH0NFMNg-hd.png" alt="Expedia virtual agent offering a secondary flow of options." loading="lazy" />
              <figcaption>They have a secondary flow available from the looks of it.</figcaption>
            </figure>
          </div>
          <h2>Flow Mapping</h2>
          <p>Created a structure of the flow of the conversations, that the user would need to be steered across and all the alternate flows, in case the expected flow was not followed.</p>
          <figure className="zoom">
            <Img src="travello/OZjyzzgSPKPMumOHO4Brp14jKA-hd.png" alt="Colour-coded conversation flow map branching into book ticket, PNR status, live train updates and other options." loading="lazy" />
          </figure>
          <h2>Planning key flows and wireframes</h2>
          <p>I developed scripts for the primary user flows, beginning with the introductory message and guiding users toward the main objective, including clearly defined outcomes. I also designed a failure state screen to handle scenarios where the chatbot is unable to interpret user inputs effectively. Due to time constraints, secondary flow scripts were not explored in this iteration.</p>
          <div className="shots wide">
            <Img src="travello/t87hgu4U3YLbo5cOJjRRCkZt5L4-hd.png" alt="Wireframe script: introduction, main menu and task list." loading="lazy" />
            <Img src="travello/jFLURjhWU9WqGjEkhjcJFAakY-hd.png" alt="Wireframe script: live train status updates." loading="lazy" />
            <Img src="travello/ZKLUOy7kOtQpiyz7yHuFNo9HPc-hd.png" alt="Wireframe script: PNR status lookup." loading="lazy" />
          </div>
          <div className="shots wide">
            <Img src="travello/GXGdyM6nSOlmwd5OEOLTRxEC5o-max.png" alt="Wireframe script: booking a ticket end to end." loading="lazy" />
            <Img src="travello/3cMids66ZM90GMKjcQLVv568RwI-max.png" alt="Wireframe script: class selection and meal ordering." loading="lazy" />
            <Img src="travello/fxsyMj9MdvmG1KyW3a2DfY2gwU-max.png" alt="Wireframe script: payment and e-ticket delivery." loading="lazy" />
          </div>
          <h2>Keeping it simple, one step at a time.</h2>
          <div className="shots">
            <Img src="travello/qkX4N548pHyQdJ17uYa9oYA38U-hd.png" alt="Travello introduction message with a Start Conversation button." loading="lazy" />
            <Img src="travello/N1e1tACHz9gEzcv3i7vkK6E89LE-hd.png" alt="Travello main menu listing the available tasks." loading="lazy" />
          </div>
          <Callouts folder="travello/callouts" height={525} space={0} items={[{id:"DSIz1tFiEVYN",l:-3,t:230,w:200,alt:"Scope is intentionally tight in deterministic conversational flows so conversations stay focused and help users complete tasks"},{id:"jQGtaKdYClWv",l:763,t:250,w:197,alt:"Show multiple options to narrow down on a single tasks and show range of options possible within chat"}]} />
          <p style={{ marginTop: "30px" }}>Our first goal was to help users focus by narrowing things down from all kinds of travel options to just trains. To do this, we created a clear, step-by-step flow that guided them through the process. I used WhatsApp's interactive pop-up list to show only the most relevant choices at each step. This made it easier for users to stay on track and focus on one task at a time without feeling overwhelmed.</p>
          <h2>Making options easier to compare</h2>
          <div className="shots">
            <Img src="travello/DkwfmPWmsisczspPPh9uPjUNA-hd.png" alt="Three train options listed with timings, fares and recommendation cues." loading="lazy" />
            <Img src="travello/WqibqPGRRtQvVu47LmFNxg389SY-hd.png" alt="Journey class selection with sleeper and tier pricing." loading="lazy" />
          </div>
          <Callouts folder="travello/callouts" height={525} space={0} items={[{id:"pCxeHfRonHDe",l:40,t:167,w:166,alt:"Bold text and spacing is used to guide attention in conversational interfaces where UI customisation is limited"},{id:"eQVUtCWJYW4R",l:40,t:392,w:166,alt:"Cues like shortest duration or recommended help users choose between trains while scanning options"},{id:"d5h246Grd4gZ",l:171,t:496,w:35},{id:"1T8I2PedVyo3",l:750,t:234,w:173,alt:"Horizontal scrolling helps replicate the seat selection experience on websites, while emojis and bolding draw attention to key information."}]} />
          <p style={{ marginTop: "30px" }}>To make the experience feel familiar, like MakeMyTrip or Ibibo, I used a horizontal scroll of text messages. Visual hierarchy made it easier to scan and compare options quickly. While sending multiple images could take up storage, linking to a webpage would interrupt the WhatsApp flow, so I chose to keep everything in-chat. The horizontal scroll made it easy for users to compare train classes side by side and pick what worked best for them. Since each card only needed to show a small amount of information, this format worked much better than a long vertical list, which could feel overwhelming and harder to scan.</p>
          <h2>Exploring around platform limitations</h2>
          <div className="shots">
            <Img src="travello/6tY0q0bz6kSUNNLBD54qhLgU5g-hd.png" alt="Boarding and drop point selection with a pre-booked meal prompt." loading="lazy" />
            <Img src="travello/Ttg7WANoR0OCY3bwd0g5HvZNno-hd.png" alt="Meal selection using WhatsApp's built-in menu." loading="lazy" />
            <Img src="travello/TUJ6Lx7iWvwPn4a0znrZXqKCJxQ-hd.png" alt="Successful payment confirmation and e-ticket delivered in chat." loading="lazy" />
          </div>
          <p style={{ marginTop: "30px" }}>I used WhatsApp's built-in menu to help users quickly browse through meal options and add items to their cart with minimal effort as opposed to showing dozen options via text or images. At the time of designing this flow, WhatsApp Pay wasn't an available feature, so I integrated a secure payment gateway link instead to allow users to complete transactions safely with a UPI provider they already trusted.</p>
          <h2>{"Learnings & Conclusion"}</h2>
          <p>An amazing learning experience, especially in designing flows in a conversational format rather than a website or app, where users typically see multiple pieces of the puzzle at once. In a conversation, each piece needs to be revealed one at a time. It also reinforced the importance of having a fail-safe or a plan B, because things can go wrong, and you're often defined by how well you design for those less-than-ideal moments. That's when users truly become loyal to a product, knowing they'll be well taken care of.</p>
          <p>This project ended up earning me my first design job and, to my surprise, left a strong impression on my recruiters.</p>
        </div>
        <NextCase href="civio.html" title="Civio" icon="icon-civio-max.png" />
      </main>
    </>
  );
}
