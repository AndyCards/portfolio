import Img from '../components/Img.jsx';
import Callouts from '../components/Callouts.jsx';
import Nav from '../components/Nav.jsx';
import CaseTop from '../components/CaseTop.jsx';
import NextCase from '../components/NextCase.jsx';

export default function Fetchr() {
  return (
    <>
      <Nav emoji />
      <main>
        <CaseTop icon="fetchr/wgGhl33C6j1zk5fMPHGpCwNHEDw-max.png" tags={["Conversation-based product search", "Mobile design"]} title="Fetchr - Reimagining Personal Shopping with AI." subtitle="Curating product discovery across platforms with conversational AI. An attempt to redefine the e-commerce shopping experience.">
          <div className="case-cover cover-mock mock-fetchr">
            <Img src="fetchr/kt3KQyIeKzDGvIgnU2Wv75QGY-max.jpg" alt="The Fetchr app shown on phones in front of a wardrobe." />
            <Img className="mock" src="fetchr/qKt0nQZpYgIhsQ8yg0mEau6ys-max.png" alt="" />
          </div>
        </CaseTop>
        <div className="case-wrap case-body">
          <h2>The problem</h2>
          <p>Online shopping is supposed to be convenient. But for most of us, it feels like falling down a rabbit hole of endless options, uncertain fits, and clothes that may work (fingers crossed)! This was a relatively untapped problem space, which meant there were no established design patterns to lean on. I had to imagine the product from scratch turning a vague mental concept into a user-friendly shopping experience.</p>
          <p>{"The choices are overwhelming, the sizing among different brands, the fit doesn't always flatter and the journey from \"Oh, this looks cute!\" to \"Confirm Order\" is a mentally exhaustive ride."}</p>
          <p className="pull wide">This is how a typical online shopping experience looks like, especially with a goal in mind.</p>
          <p>You're jumping between multiple sites, searching for a dress wondering if it'll look good on you. You guess your size because who's using a measuring tape at night? Then the delivery time ruins it, so you check another site hoping it'll come faster. And just like that, you're back to scrolling again.</p>
          <h2>Issues in the current experience</h2>
          <p>Spoke to a bunch of users casually about how they shop online and some common themes emerged from these chats.</p>
          <div className="tiles">
            <div className="tile geist pink t1">
              <b>🕐 Time Drain</b>
              <p>Spend too much time searching for styles they actually like and that fit them well.</p>
            </div>
            <div className="tile geist pink t2">
              <b>⚖️ Comparison Fatigue</b>
              <p>I have multiple tabs open. It's hard to compare similar pieces across brands or sites</p>
            </div>
            <div className="tile geist pink t3">
              <b>🌀 Choice Overload</b>
              <p>Too many options, leading to overwhelm.</p>
            </div>
            <div className="tile geist pink t4">
              <b>💡 What influences purchase?</b>
              <p>Their purchase decisions depend on ratings, reviews, price, and delivery time.</p>
            </div>
          </div>
          <h2>Understanding the problem</h2>
          <p>Online shoppers often struggle to make confident purchase decisions due to overwhelming choices and inconsistent product information.</p>
          <div className="goals">
            <div className="goal">
              <Img src="fetchr/jl4JYCfaY3fkXoBXB2HDtQD7h0.gif" alt="" aria-hidden="true" />
              <p>Reduce decision fatigue that could help result in better conversions.</p>
            </div>
            <div className="goal">
              <Img src="fetchr/DTKZ7PvMq7OYzE5ZDvLqiLmSjAs.gif" alt="" aria-hidden="true" />
              <p>Help online shoppers make more confident, decisions when shopping</p>
            </div>
          </div>
          <h2>What's been done in this space</h2>
          <p>By this stage, I had a solid understanding of Fetchr's vision: to simplify decision-making in fashion shopping using conversational AI. My next step was to examine the landscape i.e what's been tried, what worked, and what didn't. Most solutions either leaned too heavily on algorithms without user input or relied on limited inventory. There's a clear opportunity to build something that's not just smart, but also trainable, open and personal.</p>
          <div className="ctable">
            <table>
              <thead>
                <tr>
                  <th>Brand / App</th>
                  <th>Approach</th>
                  <th>Strengths</th>
                  <th>Limitations</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Stitch Fix (US)</td>
                  <td>AI + human stylists, subscription model</td>
                  <td>Strong personalization, curated boxes</td>
                  <td>Low user control over selections</td>
                </tr>
                <tr>
                  <td>Amazon Personal Shopper</td>
                  <td>Human-curated try-before-buy model (discontinued)</td>
                  <td>Home trials, basic personalisation</td>
                  <td>Limited AI capacity, suggestions tied to Amazon marketplace.</td>
                </tr>
                <tr>
                  <td>Amazon StyleSnap</td>
                  <td>Photo-based visual search with AI</td>
                  <td>Quick, visual matches</td>
                  <td>No learning over time, no deep personalization</td>
                </tr>
                <tr>
                  <td>Myntra My Stylist</td>
                  <td>Conversational AI inside app</td>
                  <td>Interactive, Relevant to India</td>
                  <td>Myntra marketplace-limited suggestions</td>
                </tr>
                <tr>
                  <td>Alle</td>
                  <td>Conversational AI inside app</td>
                  <td>Natural search, promising interface</td>
                  <td>Can't train algorithm or refine results</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2>The solution</h2>
          <p>
            Fetchr is a conversational AI shopping assistant that helps users discover clothes matching their personal style. It pulls items from various marketplaces and presents curated selections, all within a single, seamless app experience.
            {' '}
            <strong>It's not a marketplace but rather an aggregator that points you to the right one.</strong>
          </p>
          <p className="pull">What people today need isn't more options. It's smarter ones. Something intuitive. In an era where apps like Perplexity bring multiple search results together in one place, why can't we do the same for fashion?</p>
          <h2>Product carousel iterations</h2>
          <p>One of the main things, I had to think about was how would I integrate products onto the chatbot agent. There were so multiple variations of doing so.</p>
          <p>I checked with a bunch of people and asked what they preferred out of all 4 options. The responses were a split between A and C.</p>
          <p>{"They preferred Option A, cause they could easily scroll horizontally and if they liked any particular theme of looks , they could converge deeper on that. Some preferred Option C, because it helped them visualise what could be expected looking at that particular option and didn't look \"crowded\"."}</p>
          <div className="shots tight paired">
            <Img src="fetchr/DbC1kOWrGUzxA9IpTOM3bKsVlU-hd.png" alt="Chat layout option A with a horizontal row of outfit collections." loading="lazy" />
            <div className="pn pn-label">
              <b>A 👍🏼</b>
            </div>
            <Img src="fetchr/GtI7LrGamIDgzJv0euZGmDaQwX4-hd.png" alt="Chat layout option B." loading="lazy" />
            <div className="pn pn-label">
              <b>B</b>
            </div>
            <Img src="fetchr/WopzOqLcm7g5tHj0BR4Yo9qnrL8-hd.png" alt="Chat layout option C with larger previews." loading="lazy" />
            <div className="pn pn-label">
              <b>C 👍🏼</b>
            </div>
            <Img src="fetchr/da1l7gm79D1FHSN52guy3Dh1qeg-hd.png" alt="Chat layout option D with a stacked card deck." loading="lazy" />
            <div className="pn pn-label">
              <b>D</b>
            </div>
          </div>
          <div className="opt-labels">
            <b>A 👍🏼</b>
            <b>B</b>
            <b>C 👍🏼</b>
            <b>D</b>
          </div>
          <p>Users were split between A and C. A for easy horizontal scrolling and deeper exploration and Option C for clearer previews and a less crowded feel.</p>
          <figure className="zoom">
            <Img src="fetchr/iHIkn881aj1HCyM7bYnmJLlukVo-max.png" alt="The final combined solution: a collection card that expands into previews." loading="lazy" />
            <figcaption>After exploring both directions, I combined the strongest aspects of each to arrive at this final solution.</figcaption>
          </figure>
          <h2>Exploring product catalog layouts</h2>
          <p>
            A key design challenge was presenting AI-generated product searches from various sites without overwhelming users. Traditional e-commerce layouts rely on
            {' '}
            <strong>infinite vertical scrolling</strong>
            , which often leads to rapid skimming rather than thoughtful exploration. Since Fetchr is meant to feel more like a
            {' '}
            <strong>guided styling experience</strong>
            , I explored alternative browsing patterns.
          </p>
          <div className="shots wide paired">
            <Img src="fetchr/LH5pC9W71RJtdsmLIkVV0QCu8-hd.png" alt="Option 1, a vertical scrolling product grid." loading="lazy" />
            <div className="pn">
              <p>
                <strong>Option 1: Vertical Scroll</strong>
                <br />
                A familiar e-commerce pattern where products appear in a continuous feed. While intuitive, this layout can encourage users to quickly skim through many items without engaging deeply with any single product.
              </p>
            </div>
            <Img src="fetchr/cK9Paensbq3IJ2rS6jd9DSJeYOc-hd.png" alt="Option 2, a swipeable card stack." loading="lazy" />
            <div className="pn">
              <p>
                <strong>Option 2: Swipe-Based Interaction</strong>
                <br />
                Inspired by dating apps, this approach focuses on quick decision-making through swipe gestures. While the interaction felt natural, navigating back to previously viewed items introduced unnecessary friction.
              </p>
            </div>
            <Img src="fetchr/EtFZXNfroxidJfKGrsz1UE8nrAo-hd.png" alt="Option 3, a horizontal scroll of large product cards." loading="lazy" />
            <div className="pn">
              <p>
                <strong>Option 3: Horizontal Scroll (Winner winner, chicken dinner!) 🏆</strong>
                <br />
                The horizontal layout struck the right balance between control and clarity. It allows users to focus on one product at a time while still moving easily back and forth through the catalog, reducing cognitive overload and making exploration feel more intentional. But again, the scroll is limited to just a limited subset of options and not an INFINITE one.
              </p>
            </div>
          </div>
          <div className="opt-labels">
            <b>Option 1</b>
            <b>Option 2</b>
            <b>Option 3 👍🏼</b>
          </div>
          <p className="pn-src" style={{ marginTop: "30px" }}>
            <strong>Option 1: Vertical Scroll</strong>
            <br />
            A familiar e-commerce pattern where products appear in a continuous feed. While intuitive, this layout can encourage users to quickly skim through many items without engaging deeply with any single product.
          </p>
          <p className="pn-src">
            <strong>Option 2: Swipe-Based Interaction</strong>
            <br />
            Inspired by dating apps, this approach focuses on quick decision-making through swipe gestures. While the interaction felt natural, navigating back to previously viewed items introduced unnecessary friction.
          </p>
          <p className="pn-src">
            <strong>Option 3: Horizontal Scroll (Winner winner, chicken dinner!) 🏆</strong>
            <br />
            The horizontal layout struck the right balance between control and clarity. It allows users to focus on one product at a time while still moving easily back and forth through the catalog, reducing cognitive overload and making exploration feel more intentional. But again, the scroll is limited to just a limited subset of options and not an INFINITE one.
          </p>
          <h2>Chat prompted home screen</h2>
          <div className="shots">
            <Img src="fetchr/1JppaU51UHlyWqjAOZqMWQgo1Z8-hd.png" alt="Fetchr home screen with capability examples, brands and trending prompts." loading="lazy" />
            <Img src="fetchr/5AtTZwYGx3pmQyYLqTqilI-hd.png" alt="Fetchr home screen with quick reply chips and an image upload option." loading="lazy" />
          </div>
          <Callouts folder="fetchr/callouts" height={563} space={40} items={[{id:"GkAQUDzg55Fx",l:20,t:82,w:187,alt:"Helping people understand the capabilities of Fetchr through examples."},{id:"1p3Wdn31CW2z",l:753,t:104,w:180,alt:"Quick reply buttons sprinkled to spark a prompt-based shopping flow and make it feel easier to get the conversation starter"},{id:"KaKrxCa6Fcl3",l:753,t:228,w:43},{id:"B6O99CAjscmR",l:763,t:489,w:180,alt:"To allow users to upload images to find the exact look they’re going for or discover pieces that complement it perfectly."},{id:"nzGFNxQrBRpP",l:521,t:527,w:256}]} />
          <p style={{ marginTop: "30px" }}>In any shopping experience, there is routine exploration, where you tend to buy the familiar and comfortable purchases over and over. But there also is a need to be exploratory, and give the user an opportunity to diverge from their usual styles and likings. I had to be a bit mindful and ensure that there was no search bar here, because that again deflects outside a conversational product search and goes down the UI based search pattern.</p>
          <h2>Conversational product search</h2>
          <div className="shots">
            <Img src="fetchr/VfE3XMwUu1AI7JDUp9ZZNrI4-hd.png" alt="Fetchr asking the user about the vibe and occasion they have in mind." loading="lazy" />
            <video src="/media/fetchr/Mcigs0YtUJdpx381kGg1pxBulNs.mp4" muted loop playsInline preload="metadata" className="cv-vid" aria-label="Screen recording of Fetchr asking follow-up questions and returning curated outfit collections." />
            <Img src="fetchr/IfqflUfXdv9ifDrbanXAoDS57o-hd.png" alt="Fetchr returning curated outfit collections for a Goa trip." loading="lazy" />
          </div>
          <Callouts folder="fetchr/callouts" height={563} space={0} items={[{id:"k8VQkAtUYygE",l:-81,t:384,w:152,alt:"Guide with a thoughtful prompt so it’s never a dead end till you get to your goal! 🎯"},{id:"d5h246Grd4gZ",l:14,t:461,w:57},{id:"d5h246Grd4gZ",l:888,t:347,w:30},{id:"dioHI8TUoOTX",l:888,t:389,w:152,alt:"See a preview of what this collection looks like before choosing"},{id:"2nvIBtO2sgzT",l:888,t:468,w:152,alt:"Use the first icon explore similar styles and the second to iterate on your choice for more tailored results."},{id:"nzGFNxQrBRpP",l:821,t:497,w:92}]} />
          <p style={{ marginTop: "30px" }}>The heart of Fetchr is the conversational shopping assistant. Drawing from my experience in conversation design, I prototyped a conversation between the user and the AI assistant that was proactive, asking the right questions at the right time and refining its suggestions based on user input.</p>
          <h2>Horizontal product scroll</h2>
          <div className="shots">
            <video src="/media/fetchr/hdxLD0Ma9NIRIiWYNZsEj9R4.mp4" muted loop playsInline preload="metadata" className="cv-vid" aria-label="Screen recording of the horizontal product scroll in Fetchr." />
          </div>
          <Callouts folder="fetchr/callouts" height={563} space={30} items={[{id:"8XKh3TQV5KYd",l:159,t:403,w:180,alt:"Since Fetchr is not an in-built marketplace instead of pushing for immediate purchases, users can save items for later or try them on virtually."},{id:"d5h246Grd4gZ",l:296,t:528,w:43},{id:"UWoYsgbR4adA",l:620,t:204,w:180,alt:"Horizontal scroll can help the user be more intentional. A way to replicate “Tinder” for clothes but also reduce cognitive load by showing option up close one at a time."},{id:"sDd22GocWtkM",l:620,t:384,w:180,alt:"If an item is available across multiple platforms, a preview of the available options is shown."},{id:"KaKrxCa6Fcl3",l:620,t:475,w:43}]} />
          <p style={{ marginTop: "30px" }}>The conversation flow mimicked a natural back-and-forth you'd have with a personal stylist. Instead of overwhelming users with hundreds of items, the app suggested a small selection of a particular theme of clothes (10 to 15 items) at a time, allowing users to dive deeper into each choice without the distraction of endless scrolling.</p>
          <p>Horizontal Scrolls are great for showcasing one product at a time with large images and ensure each product gets attention without distraction. Also swipes gestures feel natural on mobile. Hence the decision.</p>
          <h2>Optimised for better decision making</h2>
          <div className="shots">
            <Img src="fetchr/5BV9jKnDVYchxksybOcCZIUjZw-hd.png" alt="A single product shown large in a horizontal scroll with price and marketplace." loading="lazy" />
            <video src="/media/fetchr/ivWICgOrmJnb15n9RrV2R61k1dM.mp4" muted loop playsInline preload="metadata" className="cv-vid" aria-label="Screen recording of a product detail with price and delivery comparison in Fetchr." />
            <Img src="fetchr/liILDuLTaXVTEH5YRTWW2ixSR4-hd.png" alt="Product detail with wishlist and virtual try-on options." loading="lazy" />
          </div>
          <Callouts folder="fetchr/callouts" height={563} space={0} items={[{id:"Wie1CJeTXtQb",l:1,t:228,w:70},{id:"FHLftc3WJMjk",l:-81,t:308,w:152,alt:"Since Fetchr is an aggregator of platforms, users can quickly compare prices and delivery times across."},{id:"d5h246Grd4gZ",l:889,t:236,w:28},{id:"10UUuVid3aus",l:889,t:275,w:152,alt:"Fetchr saves users’ size and color preferences, reducing decision friction during product selection."},{id:"KaKrxCa6Fcl3",l:889,t:353,w:28}]} />
          <p style={{ marginTop: "30px" }}>Once users share their data, Fetchr puts it to work. The platform assists in small decisions like color, size, delivery ETA etc so customers don't have to overthink every choice. By simplifying these decisions, Fetchr allows users to focus on what really matters i.e completing their purchase quickly and confidently.</p>
          <div className="shots">
            <Img src="fetchr/4f95T6mpb0IJoY9KBpSWk21B9s-hd.png" alt="Pincode entry and price and delivery comparison across retailers." loading="lazy" />
            <Img src="fetchr/riY4aSiRafH8Rz0X7PrihbD3fJ4-hd.png" alt="Colour selection with a style match badge and recommendation." loading="lazy" />
          </div>
          <Callouts folder="fetchr/callouts" height={563} space={55} items={[{id:"Wie1CJeTXtQb",l:137,t:390,w:70},{id:"DmXPbt1kQHqK",l:27,t:470,w:180,alt:"Since reviews help build trust and major part of decision making, summarising them would allows users to quickly understand overall feedback."},{id:"ERwafM3KtzM4",l:753,t:433,w:180,alt:"Items worn by the model and similar pieces are shown to help users discover styles they might not have been actively looking for."},{id:"2NHmMxYxDqU1",l:753,t:99,w:180,alt:"AI uses insights from onboarding to recommend a particular look and how it would likely to suit the user."},{id:"KaKrxCa6Fcl3",l:753,t:191,w:28}]} />
          <h2>Other screens (Onboarding, Add to favorites etc.)</h2>
          <div className="shots tight strip" tabIndex="0" role="group" aria-label="Other Fetchr screens, scroll sideways">
            <Img src="fetchr/GnGrbdtOMjRGWCVsVq21WSvkx6s-hd.png" alt="Onboarding screen asking the user to pick their top style picks." loading="lazy" />
            <Img src="fetchr/kfOYPBDTuFWi0cRgUG1cbSexse4-hd.png" alt="Onboarding screen asking what the user needs help with." loading="lazy" />
            <Img src="fetchr/tnwIaEkvCH72gH2XQnWjVJc4oo-hd.png" alt="Onboarding screen offering price drop notifications." loading="lazy" />
            <Img src="fetchr/dJoTvmy4Y2lVPHPsRxE8e412d0-hd.png" alt="Favourites screen." loading="lazy" />
            <Img src="fetchr/bHKX6EATGK8zcbQ5fHrg4vXgyY-hd.png" alt="Saved collections." loading="lazy" />
            <Img src="fetchr/UDpuhuK3egjqD2MFOPRy3CoVr8I-hd.png" alt="AI review summary screen." loading="lazy" />
            <Img src="fetchr/7SQ6OnB74q5s6jEHptkSoBtdTe0-hd.png" alt="AI style insights screen." loading="lazy" />
            <Img src="fetchr/HO5KFdcuRxS0UITduBVZcMYeeFU-hd.png" alt="Everything worn here, showing related items." loading="lazy" />
            <Img src="fetchr/wa1ySkNudSSiyuIlHlkUO65bK8k-hd.png" alt="Marketplace selection sheet." loading="lazy" />
            <Img src="fetchr/lvZJjCgsrWp59wyNv3SQjYPEprg-hd.png" alt="Empty state screen." loading="lazy" />
          </div>
          <h2>Conclusion</h2>
          <p>It was an exciting challenge that pushed me to explore innovative ways of using AI from scratch to make the shopping experience more efficient, and engaging. If tested and iterated upon, I believe the final design would make Fetchr a tool for fashion-forward individuals and busy professionals seeking convenience.</p>
          <p>AI should feel like a friendly companion, just like that friend who pops her head in the shopping section when you need a second opinion.</p>
        </div>
        <NextCase href="nestle.html" title="Nestlé Jamaica" icon="icon-nestle-max.png" />
      </main>
    </>
  );
}
