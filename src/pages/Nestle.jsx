import Img from '../components/Img.jsx';
import Nav from '../components/Nav.jsx';
import CaseTop from '../components/CaseTop.jsx';
import NextCase from '../components/NextCase.jsx';

export default function Nestle() {
  return (
    <>
      <Nav emoji />
      <main>
        <CaseTop icon="nestle/UgIF3KnPVkl8Iub7FLnmYe80-hd.png" tags={["Consumer goods & products", "Conversation design"]} title="Nestlé Jamaica - Transforming retail stocking with conversational solutions" subtitle="Helping retailers engage with the Nestle brand through a more convenient, on-demand ordering system.">
          <div className="case-cover">
            <Img src="nestle/Z7Z4qpyWlA3BdLmsJl3Q4C6j0U-max.jpg" alt="The Nestlé ordering assistant shown on two phones inside a stocked grocery store." />
          </div>
        </CaseTop>
        <div className="case-wrap case-body">
          <p className="meta-line" style={{ marginTop: "42px" }}>
            <b>Project team</b>
            {' '}
            1 Product Designer (Me) • 1 Developer • 1 Project Manager • Nestle Team. Timeline - 2 Months
          </p>
          <h2>The backstory</h2>
          <p>Retailers in Jamaica relied on manual or inconsistent processes to restock inventory, making ordering time-consuming and often inconvenient. Limited access to ordering channels also meant they couldn't place orders when it suited them, leading to delays and potential stockouts.</p>
          <p>Nestlé wanted to create a conversational experience for existing shop owners to place orders directly from the Nestlé Distribution Facility. The company partnered with Yalo AI to explore a conversational commerce solution that felt easy and accessible especially for users with limited digital experience.</p>
          <div className="tiles">
            <div className="tile serif cream t1">
              <b>📞 Phone Calls</b>
              <p>Shop owners call their Nestlé Partner.</p>
              <p>They verbally list the Nestlé products they wish to pick up.</p>
            </div>
            <div className="tile serif cream t2">
              <b>💬 Whatsapp Messaging</b>
              <p>Shop owners send a message via WhatsApp with the list of desired items.</p>
              <p>
                The Nestlé Partner replies with:
                <br />
                • Stock availability
                <br />
                • Total cost
                <br />
                • Payment due on pickup.
                <br />
                • Pictures of Products.
              </p>
            </div>
            <div className="tile serif cream t3">
              <b>📱 Would a conversational solution be a fit?</b>
              <p>
                Shop owners:
                <br />
                • Own smartphones
                <br />
                • Are comfortable with basic WhatsApp features (texting and calling)
                <br />
                • Prefer simple, familiar methods of communication
              </p>
            </div>
          </div>
          <p className="caption-serif">This flow is time-consuming and highly dependent on the Sales rep's availability. It also offers no visibility into real-time stock, pricing, or ordering history for the shop owner.</p>
          <h2>The solution</h2>
          <p>Designed a conversational WhatsApp assistant that enables shop owners to place orders directly with Nestlé's distribution system. The experience is simple, familiar, and accessible thereby allowing retailers to browse products, place orders, and restock seamlessly through chat.</p>
          <h2>{"Insights from stakeholders & research"}</h2>
          <p>Like in a typical B2B setup, direct access to end users was limited. To bridge this gap, I worked closely with Nestlé stakeholders to understand the users who were small and medium shop owners based in urban Jamaica. Since direct interviews weren't feasible, I gathered insights through internal team conversations with Nestle stakeholders and secondary research about how our users performed their day to day jobs, and basically understand why would they use a chatbot.</p>
          <div className="insights">
            <div>60% of customers currently send orders via WhatsApp or Email.</div>
            <div>Business communication primarily in English.</div>
            <div>Poor internet connectivity or expensive data plans limit heavy data usage</div>
            <div>Lack of digital tools tailored for small business ordering.</div>
            <div>Small shops often get deprioritised by distributors.</div>
            <div>Shop owners need to research distributors before you select one.</div>
            <div>Shop owners prefer paying in cash.</div>
          </div>
          <h2>Persona of the agent</h2>
          <p>{"I also developed a bot persona. Why give personality to a chatbot? Our brains are constantly trying to make sense of who we're interacting with even when we can't see them. Humans also tend to unconsciously assign a personality or even imagine a \"face\" behind a voice or written text, especially in conversational interfaces like chatbots, messaging apps, or emails."}</p>
          <p>Defining a bot persona early in the design process gave us a consistent voice and tone to follow across all interaction flows.</p>
          <figure className="zoom">
            <Img src="nestle/eAHnz25tQaBv7I0yT20ZWC2PuwY-hd.png" alt="Persona card for Nati, Nestlé Sales Advisor, listing personality, tone of voice, communication style and things to avoid." loading="lazy" />
            <figcaption>The bot needed to feel like a friendly, trustworthy Nestlé sales rep. Someone reliable, clear, and easy to talk to.</figcaption>
          </figure>
          <h2>Mapping out the flows</h2>
          <p>I started with flowchart mapping because it gave me a clear way to plan how users would actually talk to the assistant, what paths they'd take, where they might get stuck, and how we'd guide them forward. Mapping it all out visually made it way easier to catch gaps early and show stakeholders exactly how the assistant would behave. It was a great way to get everyone aligned before jumping into writing the actual conversations.</p>
          <div className="flow">
            <div className="tile grey">
              <b>👋 Entry Point</b>
              <p>The shop owner opens the WhatsApp chat with the Nestlé assistant (after a push notification or being informed by Nestle rep)</p>
            </div>
            <div className="tile mint">
              <b>🔐 Authentication</b>
              <p>The assistant greets them and asks for their unique store code. Once entered, the store owner is verified.</p>
            </div>
            <div className="tile amber">
              <b>🛒 Placing an order</b>
              <p>The user chooses to place new order or by repeating last one. If last order, the assistant summarizes the order on chat.</p>
            </div>
            <div className="tile lilac">
              <b>🛍️ Browsing Products</b>
              <p>If a new order, user gets a link to a lightweight web app to scroll through products with clear images and prices. An order summary is shown.</p>
            </div>
            <div className="tile sky">
              <b>📊 Feedback Collection</b>
              <p>After the order is confirmed, the assistant politely asks for quick feedback. This helps improve service quality and bot flows.</p>
            </div>
            <div className="tile peach">
              <b>💬 Support</b>
              <p>Users can ask the bot questions. For complex issues, the assistant offers to connect them with a Nestlé rep directly on WhatsApp.</p>
            </div>
          </div>
          <p className="caption-serif">A brief level overview of main flows of the live bot.</p>
          <h2>When things go unplanned</h2>
          <p>In real-world conversations, things rarely go exactly as planned and the same holds true in conversational UX. Designing conversations that handle error and redirect the user with hints on what is expected of them or providing alternate solutions is very important. Below are some examples of kinds of issues that we would have to design for</p>
          <div className="wcards">
            <div className="wcard">
              <b>Incorrect Input</b>
              <p>When the user authenticates incorrectly, provide the necessary hints and redirect the user.</p>
              <p>{"\"⚠️ There is no store with this customer code. Keep in mind, this is a 10-digit number to be entered. Would you like to try again?\""}</p>
            </div>
            <div className="wcard">
              <b>Error Handling Example</b>
              <p>When the agent doesn't understand what the user intends to do.</p>
              <p>{"\"😲 Apologies! We faced an issue while loading the cart details. Please try placing your order again!\""}</p>
            </div>
            <div className="wcard">
              <b>Agent Handoff</b>
              <p>When the situation requires a human intervention. When needed, users can easily connect with a real Nestlé rep. The transition is seamless, with context passed along:</p>
              <p>{"\"🔎 Let me search for an available agent. Please wait while we connect you to a live agent.\""}</p>
            </div>
            <div className="wcard">
              <b>Abandoned Cart Reminders</b>
              <p>This message is automatically sent to shop owners who began placing an order but didn't complete it.</p>
              <p>{"\"🛒 Just a quick reminder! Looks like you started an order but didn't finish it. Want to take another look? 👇 Tap below to review & complete it.\""}</p>
            </div>
          </div>
          <h2>Core Screens</h2>
          <p>The business name and conversations have been slightly modified to maintain confidentiality while still retaining the concepts used. Although this is a live project, it remains restricted and is designed exclusively for B2B use and not intended for public access or visibility.</p>
          <div className="shots tight shot-figs">
            <figure>
              <Img src="nestle/bAhOihWtxHXnxpzLOGLOz1kXbw-hd.png" alt="Store verification and delivery address confirmation in WhatsApp." loading="lazy" />
              <figcaption>Confirm address upfront to show relevant inventory.</figcaption>
            </figure>
            <figure>
              <Img src="nestle/OXuMvdzxMxkinEjuEvI4t1ShuNo-hd.png" alt="Guidance on how to place an order, with a View Products button." loading="lazy" />
              <figcaption>{"Add guidance to indicate that \"View Products\" opens the full catalog."}</figcaption>
            </figure>
            <figure>
              <Img src="nestle/ylTU2dWe8TmtwHSkUWDWNARwhNM-hd.png" alt="Items added to the cart with a confirm order prompt." loading="lazy" />
              <figcaption>Confirm items in the order, with an option to still make changes</figcaption>
            </figure>
            <figure>
              <Img src="nestle/KrEnZDmnxZSNoSrAx3Ny1Ni9Vo-hd.png" alt="Final order receipt with totals and pickup details." loading="lazy" />
              <figcaption>An order receipt is shown after confirmation for record and re-assurance</figcaption>
            </figure>
          </div>
          <div className="shots tight shot-figs">
            <figure>
              <Img src="nestle/3JUf3kGwl3pen8JhjBA6B4OuPUc-hd.png" alt="End of flow feedback question asking how easy the order was." loading="lazy" />
              <figcaption>End-of-flow feedback to assess ease of use.</figcaption>
            </figure>
            <figure>
              <Img src="nestle/ciz6Yud4xDYilSQkcaz2thJaM-hd.png" alt="Handoff to a live support agent." loading="lazy" />
              <figcaption>Hand off to a support agent when needed.</figcaption>
            </figure>
            <figure>
              <Img src="nestle/niaXTLZSmUYinSUpNFVCYmKxL98-hd.png" alt="FAQ list of popular questions inside the chat." loading="lazy" />
              <figcaption>FAQ section to help users quickly find answers to common questions</figcaption>
            </figure>
            <figure>
              <Img src="nestle/SDMi4FS6i3Yub6LSbpGq0fffI-hd.png" alt="Abandoned cart reminder prompting the user to complete their order." loading="lazy" />
              <figcaption>Abandoned cart reminder to encourage checkout and improve conversions.</figcaption>
            </figure>
          </div>
          <h2>{"Learnings & conclusion"}</h2>
          <p>This project was one I managed from scratch to launch. I collaborated closely with a cross-functional team of three which included a project manager, developer working across multiple countries. It was a rewarding experience partnering with such a fantastic client.</p>
          <div className="takeaways">
            <div>Human-like tone in chatbots responses increase user comfort.</div>
            <div>Digital solutions must account for slow internet or limited data especially for developing countries.</div>
            <div>Automation should always be supported by easy access to human assistance.</div>
            <div>Designing well for the unpleasant scenarios is underrated, but if done well, increases trust massively.</div>
          </div>
          <h2>Evolving the experience with LLM-powered flexibility</h2>
          <p>We started with a fully deterministic flow, where every step and response was predefined, but as LLMs became more viable, we shifted toward a hybrid approach that still kept the structure intact while making the interaction feel less rigid. The goal was not to make the experience completely open-ended. Instead, we introduced flexibility only where it genuinely improved usability. The system now understands user intent.</p>
          <p>Users can just say what they want in their own words, something like a product and the quantity and the system figures it out and matches it with what's available in real time. It makes ordering feel more direct, without needing to browse through a catalog. So now, Mario can order milk, and the system guides him step by step by showing a few relevant options in the milk category. This way, users still feel in control, but aren't left guessing what to do next.</p>
          <p>As users add or remove items from their cart, the system gives small, clear updates. It confirms actions, handles changes smoothly, and lets users know if their cart is empty.</p>
          <p>We also noticed that not all users recall product names or prefer conversational exploration, especially with large inventories. To support this, we introduced a grid-based product catalog as a fallback for quick browsing. In practice, this balance between structure and flexibility made the experience feel more natural while maintaining clarity and control.</p>
          <p className="label-kicker">{"What Changed & Why It Matters"}</p>
          <div className="changes">
            <div>
              <span className="dot" style={{ background: "#4f6ef7" }}>🔀</span>
              <b>Intent Understanding</b>
              <p>The system understands what users want, even if they don't follow a set path.</p>
            </div>
            <div>
              <span className="dot" style={{ background: "#27c08a" }}>📦</span>
              <b>Real-time Input Mapping</b>
              <p>Inputs like 'milk' are mapped to stock inventory without exposing back-end complexity.</p>
            </div>
            <div>
              <span className="dot" style={{ background: "#2f8de4" }}>🎚️</span>
              <b>Smart Nudges</b>
              <p>Users get relevant categories and narrowing options based on context.</p>
            </div>
            <div>
              <span className="dot" style={{ background: "#f0a52a" }}>🛒</span>
              <b>Seamless Cart Updates</b>
              <p>Additions, removals, and changes are confirmed instantly with simple prompts.</p>
            </div>
            <div>
              <span className="dot" style={{ background: "#8a6ef5" }}>✨</span>
              <b>Clarity + Control</b>
              <p>The experience feels natural, intuitive, and easy — without being overwhelming.</p>
            </div>
          </div>
          <h2>Key performance highlights</h2>
          <p>{"A quick look at how stores engaged with the assistant and what it delivered. The cherry on cake, was the adoption of the chatbot by the brand in another neighbouring country, Trinidad & Tobago. 🇹🇹"}</p>
          <div className="metrics">
            <div className="metric">
              <b>1071</b>
              <span>Stores onboarded to Nestlé</span>
            </div>
            <div className="metric">
              <b>$1.64M</b>
              <span>Revenue Generated</span>
            </div>
            <div className="metric">
              <b>$1.47K</b>
              <span>Avg. Revenue Per Order</span>
            </div>
            <div className="metric">
              <b>15</b>
              <span>Avg. Products Per Order</span>
            </div>
            <div className="metric">
              <b>4</b>
              <span>Monthly Orders Per Store</span>
            </div>
          </div>
        </div>
        <NextCase href="travello.html" title="Travello" icon="icon-travello-max.png" />
      </main>
    </>
  );
}
