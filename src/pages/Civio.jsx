import Img from '../components/Img.jsx';
import Nav from '../components/Nav.jsx';
import CaseTop from '../components/CaseTop.jsx';
import NextCase from '../components/NextCase.jsx';

export default function Civio() {
  return (
    <>
      <Nav />
      <main>
        <CaseTop icon="civio/rIENhuKSngOjttTrrTvYbUNeho.png" tags={["Social initiatives", "Mobile design"]} title="Civio – Turning your community ideas into socially funded solutions." subtitle="Enabling social initiatives through a digital democracy framework">
          <div className="case-cover cv-cover">
            <Img src="civio/O5xnDCldaCw18pCZY9pL12JUBs8-max.jpg" alt="The Civio app shown on a phone over an aerial view of a neighbourhood." loading="lazy" />
            <Img className="cv-phone-frame" src="civio/8CU3voX0ECY5P8UtcdVATRBKL8-hd.png" alt="" />
            <video className="cv-vid cv-phone-vid" src="/media/civio/0b0UXNuU52L0mbi6K4zLQiBioo.mp4" muted loop playsInline preload="auto" aria-label="Screen recording of the Civio app"></video>
          </div>
        </CaseTop>
        <div className="case-wrap case-body">
          <p data-i="0" className="meta-line">
            <b>The Team</b>
            {' '}
            1 Product Designer (Me) • 2 Developers • 1 Product Manager. Timeline (3 Months)
          </p>
          <h2 data-i="1">What does Civio do?</h2>
          <p data-i="2" className="c249">We've all come across issues in our neighborhoods, potholes that never get fixed, garbage piling up, or broken streetlights that stay broken for weeks. Most of the time, we either ignore them or don't know where to report them.</p>
          <p data-i="3" className="c249">
            That's where
            {' '}
            <strong>Civio</strong>
            {' '}
            comes in.
          </p>
          <p data-i="4" className="c249">
            <strong>Civio</strong>
            {' '}
            was designed to change that experience by turning passive complaints into collective action, where communities can come together to not just highlight problems, but suggest ways to solve, and take a democratic approach to actually solve them.
          </p>
          <h2 data-i="5">What did I do?</h2>
          <p data-i="6" className="c249">Civio was an early-stage product engagement based on a brief provided by the founders. Since direct user research was outside the project scope, I used competitor analysis, existing civic-reporting patterns, and product assumptions to shape the initial experience. These decisions would need to be validated through usability testing before launch.</p>
          <h2 data-i="7">Current civic system</h2>
          <p data-i="8">Urban infrastructure issues like potholes, littered areas, water crowding issues etc persist across cities despite being widely experienced. The existing systems are:</p>
          <div data-i="9" className="cv-notes">
            <div className="cv-note">
              <p>Fragmented channels and non-transparency of the process.</p>
            </div>
            <div className="cv-note">
              <p>No real-time updates or visibility once issues are reported.</p>
            </div>
            <div className="cv-note">
              <p>Resolutions are delayed or non satisfactory (if they happen at all)</p>
            </div>
          </div>
          <p data-i="10">As a result, most issues go unreported or unresolved due to a lack of trust and accountability in the system itself, creating a gap between citizens and civic action.</p>
          <p data-i="11">
            The system is also fragmented. We already have a bunch of government apps like
            {' '}
            <strong>BBMP</strong>
            ,
            {' '}
            <strong>BMC</strong>
            ,
            {' '}
            <strong>MCD, Swachhata MoHUA</strong>
            {' '}
            etc. each tied to specific departments and issue types, making it unclear where to report what. There are Twitter accounts dedicated to civic issues like Pothole warriors, RoadPravasiGroup etc in different areas of the country to fill this gap.
          </p>
          <p data-i="12">
            <strong>However, there is no single system that brings together reporting, visibility, and resolution, making civic participation feel useless and inefficient.</strong>
          </p>
          <figure data-i="13" className="zoom">
            <Img src="civio/ArXZEyPod1oz7V5O8wJXNrpYklk-hd.png" alt="A sticky note board comparing less effective and more effective civic reporting channels." loading="lazy" />
            <figcaption>Did a quick analysis of the current solutions to see what fared slightly better than the rest here.</figcaption>
          </figure>
          <div data-i="14" className="cv-cards">
            <div className="cv-card cv-a">
              <div className="cv-card-head">
                <span className="cv-pill" style={{ background: "rgba(37,99,235,.1)", color: "rgb(37,99,235)" }}>Citizen Journalism</span>
                <span className="cv-card-emoji">📢</span>
              </div>
              <div className="cv-card-rule" style={{ background: "rgba(37,99,235,.15)" }}></div>
              <div className="cv-card-body">
                <h4>Twitter Social Warriors</h4>
                <p>
                  The handle
                  {' '}
                  <strong>@PotholeWarriors</strong>
                  , started by Mushtaq Ansari in Mahim, has been actively reporting pothole issues across Mumbai for years.
                </p>
                <div className="cv-quote">
                  <p>“After tweeting the exact location and giving details, the authorities try to address the issue within one or two days — and tweet a photo back once it’s resolved.”</p>
                </div>
                <p className="cv-by">— Mushtaq Ansari, @PotholeWarriors</p>
              </div>
            </div>
            <div className="cv-card cv-b">
              <div className="cv-card-head">
                <span className="cv-pill" style={{ background: "rgba(217,119,6,.1)", color: "rgb(180,83,9)" }}>BMC Initiative</span>
                <span className="cv-card-emoji">🚧</span>
              </div>
              <div className="cv-card-rule" style={{ background: "rgba(217,119,6,.2)" }}></div>
              <div className="cv-card-body">
                <h4>#PotholeChallenge FTW</h4>
                <p>
                  In
                  {' '}
                  <strong>November 2019</strong>
                  , the Brihanmumbai Municipal Corporation launched a citizen-engagement campaign to involve residents in road reporting.
                </p>
                <ul>
                  <li>
                    <p>
                      Citizens reported potholes via the
                      {' '}
                      <strong>“MyBMC Pothole Fixit” app</strong>
                      {' '}
                      with a selfie.
                    </p>
                  </li>
                  <li>
                    <p>Potholes needed to be at least 3 inches deep on a BMC-maintained road.</p>
                  </li>
                  <li>
                    <p>
                      Campaign ran
                      {' '}
                      <strong>November 1–7</strong>
                      . Unfixed potholes earned citizens a
                      {' '}
                      <strong className="cv-amber">₹500 reward</strong>
                      .
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <p data-i="15" className="caption-serif">
            Citizen participation on such civic issues, are in fact encouraged or needed
            <br />
            to bring attention to issues in different localities.
          </p>
          <h2 data-i="16">Identified gaps in the current system.</h2>
          <p data-i="17">These gaps highlight a clear opportunity to rethink civic engagement. Issues are frequently duplicated, left unresolved, or closed without transparency, leading to disengagement over time. There is little visibility into the lifecycle of a complaint, limited ways to rally community support, and almost no incentive for citizens to participate consistently.</p>
          <figure data-i="18" className="zoom">
            <Img src="civio/pBPE5D8BprE4rJwRL8hMfLlT8Q-hd.png" alt="A board of yellow sticky notes listing experience gaps and opportunity areas." loading="lazy" />
          </figure>
          <div data-i="19" className="cv-frames cv-sky">
            <div className="cv-frame">
              <b>Scope mismatch</b>
              <p>Different apps are meant for different issues- one for roads 🛣️, one for litter 🚮.</p>
            </div>
            <div className="cv-frame">
              <b>Superficial closure</b>
              <p>Ticket “closure” ≠ On-ground resolution 🚫</p>
            </div>
            <div className="cv-frame">
              <b>Channel Fragmentation</b>
              <p>Social media complaints (though effective) 📢 are not centralised and tracked.</p>
            </div>
            <div className="cv-frame">
              <b>Audit trail missing</b>
              <p>No proper Issue tracking 🧾 and it's history - can't tell if it's a first-time issue or a recurring one.</p>
            </div>
          </div>
          <h2 data-i="20">What currently works!</h2>
          <p data-i="21">
            When an issue is made
            {' '}
            <strong>public</strong>
            , backed by
            {' '}
            <strong>visual proof</strong>
            , and
            {' '}
            <strong>has an audience</strong>
            , resolution moves at a much better speed.
          </p>
          <div data-i="22" className="cv-frames cv-mint">
            <div className="cv-frame">
              <p>Clear Photos + Location of the issue.</p>
            </div>
            <div className="cv-frame">
              <p>Escalation on issues on social media handles like X. Tagging City Officials, Police and Ward Officials</p>
            </div>
            <div className="cv-frame">
              <p>Social Media + Community Pressure. Who you know (related to how influential you are) determines speed of resolution</p>
            </div>
            <div className="cv-frame">
              <p>Resolution of the issue are accompanied by acknowledgement of after-photos. (Not Always) though by authorities.</p>
            </div>
          </div>
          <h2 data-i="23">How Civio turns a complaint into collective action</h2>
          <p data-i="24">A citizen can discover an existing problem or report a new one, add the necessary context and evidence, and then bring it to the wider community. From there, people can validate the issue, suggest possible solutions, and support the ones they believe are worth pursuing. Organizations or contractors can then submit bids, the community can back a solution, and the work can move forward. Once completed, the resolution can be verified and added to the issue's history, so people can see not just what was reported, but what happened afterwards.</p>
          <figure data-i="25" className="zoom">
            <Img src="civio/30mF794y5IX0Lx2bYFXaUDERVA.webp" alt="Eight panel storyboard showing the Civio loop from discovering a pothole to a verified repair." loading="lazy" />
          </figure>
          <h2 data-i="26">Key Design Decisions</h2>
          <h3 data-i="27">1. Skip location entry. Geo-tag every camera shot with the user's location.</h3>
          <p data-i="28">
            The goal was to make the reporting feature
            {' '}
            <strong>quick</strong>
            {' '}
            and
            {' '}
            <strong>low-effort,</strong>
            {' '}
            balancing speed and ease of submission with the need to guide the user to enter information correctly here. Priority was given to ease over accuracy of info, understanding that users may be reporting incidents while walking, riding, or under time constraints.
          </p>
          <p data-i="29">If this feature is not implemented effectively, it could lead to the app's failure due to a lack of reported incidents.</p>
          <figure data-i="30" className="zoom">
            <Img src="civio/Vg21DefsQ7nCZu4KkxgAzsE5xc-hd.png" alt="Option 1 wireframes: a multi step reporting flow with manual location pinning." loading="lazy" />
          </figure>
          <p data-i="31" className="c249">
            Option 1:
            {' '}
            <strong>Step-by-Step Reporting for Better Accuracy</strong>
            <br />
            <span className="cv-brk"></span>
            {' '}
            The initial idea was that breaking the issue reporting flow into multiple steps would improve accuracy, particularly in how users define the subject and describe the issue. But a multi-step flow risked increasing user drop-off, as many users would prefer to report quickly and move on. Also, letting users pin the site location was a risk which could lead to inaccuracies which could create additional challenges for the on-site investigation team.
          </p>
          <figure data-i="32" className="zoom">
            <Img src="civio/lKHzvyUetnPiZgT5Y4uNadOmI-hd.png" alt="Option 2 wireframes: a single step create post form." loading="lazy" />
          </figure>
          <p data-i="33" className="c249">
            Option 2:
            {' '}
            <strong>Single-Step Form for speed</strong>
            <br />
            <span className="cv-brk"></span>
            {' '}
            A single-step form optimized for speed reduces submission time but can overwhelm users with too many fields and in general, people hate forms. It also lacks guidance, making it harder for users to provide accurate information.
          </p>
          <figure data-i="34" className="zoom">
            <Img src="civio/S1jYTgOFQWS0Hnu9bunG4Iw5F4-max.png" alt="Option 3 wireframes: capture first, with automatic geo-tagging." loading="lazy" />
          </figure>
          <p data-i="35" className="c249">
            Option 3:
            {' '}
            <strong>Fast Capture with Built-in Accuracy ✅</strong>
            <br />
            <span className="cv-brk"></span>
            {' '}
            Location tagging was not left to users to avoid inaccuracies. Instead, reports are automatically geo-tagged when a photo or video is captured. The natural instinct of people is to take a picture or take a recording when something happens in public these days, capturing media was made the first step and at least one image or video is mandatory.
          </p>
          <p data-i="36">The final flow prioritizes quick capture while still allowing users to add additional details of the issue if needed at a later stage maybe in the comfort of their home or office.</p>
          <h2 data-i="37" className="cv-num" data-n="2">Refining the incident detail page</h2>
          <p data-i="38">On Civio, a single incident can be approached in multiple ways. For example, a park renovation could be executed through a complete overhaul led by contractors, or through a more cost-effective approach by engaging volunteers who contribute their skills (e.g., painting, cleaning, landscaping).</p>
          <p data-i="39">
            Each idea can further be backed by
            {' '}
            <strong>bids</strong>
            {' '}
            from organizations such as private contractors or CSR initiatives. These bids vary in
            {' '}
            <strong>scope, cost, and timeline</strong>
            , giving citizens multiple options. Users can then support a bid they trust. The page needed to handle a bunch of things at once, but in a way that still felt simple and intuitive.
          </p>
          <h3 data-i="40">We need the citizen to</h3>
          <div data-i="41" className="cv-notes cv-notes-sm">
            <div className="cv-note">
              <p>Get a clear understanding of what the incident is about 🔍</p>
            </div>
            <div className="cv-note">
              <p>Explore different ideas suggested by the community 💡</p>
            </div>
            <div className="cv-note">
              <p>Upvote ideas they believe are the best solution 👍</p>
            </div>
            <div className="cv-note">
              <p>Support or contribute to a bid that helps bring an idea to life 🪙</p>
            </div>
          </div>
          <figure data-i="42" className="zoom">
            <Img src="civio/hj36BxC9AkdhOIolJwEkIwNoKYA.webp" alt="Four iterations of the incident detail page, ending in a focused design showing the top idea and two bids." loading="lazy" />
          </figure>
          <h2 data-i="43" className="cv-num" data-n="4">Re-evaluating the Report Issue CTA</h2>
          <p data-i="44">
            A usability test conducted by the product analyst showed that users weren't sure where to report an issue. The feedback made sense. The existing
            {' '}
            <strong>Report Issue</strong>
            {' '}
            action was easy to miss.
          </p>
          <p data-i="45">
            I didn't want to solve this with a large, prominent button either, as I was trying to keep the interface clean and minimal. So I explored a few ways to improve its discoverability without adding visual clutter. One direction was a floating
            {' '}
            <strong>Report Issue</strong>
            {' '}
            button that stayed accessible as users scrolled, making the action easy to reach without taking up permanent space on the screen.
          </p>
          <div data-i="46" className="shots wide">
            <Img src="civio/0fgmVPj0MieB1IAUjB8Az4FVqaI-hd.png" alt="Home screen with a labelled Report Issue pill button." loading="lazy" />
            <Img src="civio/5xoan2wh9SHRM5ScCqwepLmCFs-hd.png" alt="Home screen with the button collapsed into a floating plus." loading="lazy" />
            <Img src="civio/vPMTYXqquMTyYQTuoG2DJRKne8-hd.png" alt="Home screen with a first-time tooltip explaining the plus button." loading="lazy" />
            <div className="cv-mgnote">
              <p>
                Added a text label to make
                {' '}
                <strong>Report Issue</strong>
                {' '}
                more visible, but the black button felt too prominent and took up valuable space.
              </p>
              <Img className="cv-sticker r5" src="civio/hHudgYWnj71BgSZT5GqfEQLT5F4.png" alt="" />
            </div>
            <div className="cv-mgnote">
              <p>
                The labelled pill improved discoverability but was a hindrance to scrolling the page, so it collapses into a floating
                {' '}
                <code>+</code>
                {' '}
                button on downward scroll like Gmail.
              </p>
              <Img className="cv-sticker r9" src="civio/hHudgYWnj71BgSZT5GqfEQLT5F4.png" alt="" />
            </div>
            <div className="cv-mgnote">
              <p>
                Added a first-time tooltip for a
                {' '}
                <strong>first time user</strong>
                {' '}
                to explain that the
                {' '}
                <code>+</code>
                {' '}
                button is used to report an issue.
              </p>
              <p>The tooltip alone is not enough. It solves the problem only for users who notice, remember, and understand it during onboarding.</p>
            </div>
          </div>
          <div data-i="47" className="cv-gnotes">
            <div className="cv-gnote">
              <p>
                Added a text label to make
                {' '}
                <strong>Report Issue</strong>
                {' '}
                more visible, but the black button felt too prominent and took up valuable space.
              </p>
              <Img className="cv-sticker r5" src="civio/hHudgYWnj71BgSZT5GqfEQLT5F4.png" alt="" />
            </div>
            <div className="cv-gnote">
              <p>
                The labelled pill improved discoverability but was a hindrance to scrolling the page, so it collapses into a floating
                {' '}
                <code>+</code>
                {' '}
                button on downward scroll like Gmail.
              </p>
              <Img className="cv-sticker r9" src="civio/hHudgYWnj71BgSZT5GqfEQLT5F4.png" alt="" />
            </div>
            <div className="cv-gnote">
              <p>
                Added a first-time tooltip for a
                {' '}
                <strong>first time user</strong>
                {' '}
                to explain that the
                {' '}
                <code>+</code>
                {' '}
                button is used to report an issue.
              </p>
              <p>The tooltip alone is not enough. It solves the problem only for users who notice, remember, and understand it during onboarding.</p>
            </div>
          </div>
          <h2 data-i="48">The system behind the screens here</h2>
          <h3 data-i="49">Introducing Civio through splash screens</h3>
          <p data-i="50">I used the splash screens to explain Civio before users had to start figuring things out for themselves. The aim was not to walk through every feature. It was to give people a quick sense of what the app is for, what they can do with it, and what kind of experience they are stepping into.</p>
          <p data-i="51">That way, the first few interactions inside the product are spent using it, rather than trying to understand what Civio does.</p>
          <div data-i="52" className="shots tight">
            <Img src="civio/9sCYiLjjok3qX5VZiCU3bZpbok-hd.png" alt="Splash screen: spot issues, spark a change." loading="lazy" />
            <Img src="civio/1H1bwLNnFWj9BBzy0QJZ2rE4oVw-hd.png" alt="Splash screen: back ideas, make change happen." loading="lazy" />
            <Img src="civio/fUS9KONiJbmkl5SPP1qbq6XM4-hd.png" alt="Splash screen: find the right people, get it done." loading="lazy" />
            <Img src="civio/Q1N4xWKg6NGndGr3iiy7eisddU-hd.png" alt="Welcome to Civio sign-in screen." loading="lazy" />
          </div>
          <h3 data-i="53">Reporting an issue with as little friction as possible</h3>
          <p data-i="54" className="cw">Civio captures the photo, time and location during reporting, so users only need to focus on explaining what happened. Once published, the issue becomes visible to the community, where others can follow it, add evidence, or repost it instead of creating duplicates.</p>
          <div data-i="55" className="cv-ann shots wide">
            <Img src="civio/V20yT4c0Bs0HIDCG8jKCqfCO0eo.png" alt="Writing a streetlight report with a character counter." loading="lazy" />
            <p className="cv-sidenote">Added character limits to keep reports focused and the feed visually consistent.</p>
            <Img src="civio/3oeUuFrQCUXcLxCPvHxJGXSJ9E-hd.png" alt="Selecting a category and attaching photos." loading="lazy" />
            <p className="cv-sidenote">Used horizontal scrolling for categories as a tradeoff to keep all post requirements on a single screen.</p>
            <Img src="civio/SkAytAIpKX50y6xMG5qjcu1fG8-hd.png" alt="Thank you screen awarding 75 points for the report." loading="lazy" />
            <p className="cv-sidenote">Added a gamification element to reward users for every action taken on platform.</p>
            <Img className="cv-an" src="civio/GgC8uUosceYCFZBdhM6pevPXp4-max.png" alt="" style={{ left: "-50px", top: "285px", width: "180px", height: "74.9px" }} loading="lazy" />
            <Img className="cv-an" src="civio/d5h246Grd4gZxGkcVXIBrxo.png" alt="" style={{ left: "92px", top: "360px", width: "38px", height: "53.5px" }} loading="lazy" />
            <Img className="cv-an" src="civio/nzGFNxQrBRpP2CkAbwF6hi22I5w.png" alt="" style={{ left: "997px", top: "553px", width: "92px", height: "15.9px" }} loading="lazy" />
            <Img className="cv-an" src="civio/gWfc3Loy3rt3gFn6fJ2mcuWuQ-max.png" alt="" style={{ left: "1089px", top: "515px", width: "180px", height: "91.6px" }} loading="lazy" />
          </div>
          <div data-i="56" className="shot-caps cv-textcap">
            <p>Added character limits to keep reports focused and the feed visually consistent.</p>
            <p>Used horizontal scrolling for categories as a tradeoff to keep all post requirements on a single screen.</p>
            <p>Added a gamification element to reward users for every action taken on platform.</p>
          </div>
          <h3 data-i="57">Keeping duplicate reports in one place</h3>
          <p data-i="58">If Civio detects that an issue has already been reported nearby, users are prompted to re-post the existing report instead of creating another one. They can repost it to give it more visibility, follow it for updates, or add more evidence. This keeps the activity around one issue, making it easier for the community to see how much support it has and what new information has been added.</p>
          <div data-i="59" className="cv-ann shots wide">
            <Img src="civio/7mhaY15whOCTubu5jCmhdUSWk0-hd.png" alt="Report issue screen for uncollected garbage." loading="lazy" />
            <p className="cv-sidenote">Used horizontal scrolling for categories as a tradeoff to keep all post requirements on a single screen.</p>
            <Img src="civio/iWtuS2CPbh0ecrZ8ewLyplsgy4-hd.png" alt="Notice that the problem has already been reported nearby." loading="lazy" />
            <Img src="civio/sacJAo6Vk3jlZIVCo3QEUqAtLwE-hd.png" alt="Repost issue screen linking to the original report." loading="lazy" />
            <p className="cv-sidenote">Instead of discarding a duplicate report, users can repost the original and help it get more attention and add more details to the issue.</p>
            <Img className="cv-an" src="civio/Mq5wUFGcd1Rr7EsDG3OTu4mE1eo-max.png" alt="" style={{ left: "-51px", top: "324px", width: "180px", height: "91.6px" }} loading="lazy" />
            <Img className="cv-an" src="civio/d5h246Grd4gZxGkcVXIBrxo.png" alt="" style={{ left: "72px", top: "415px", width: "57px", height: "80.3px" }} loading="lazy" />
            <Img className="cv-an" src="civio/d5h246Grd4gZxGkcVXIBrxo.png" alt="" style={{ left: "1072px", top: "413px", width: "40px", height: "56.3px", rotate: "180deg" }} loading="lazy" />
            <Img className="cv-an" src="civio/dRUv7cbZGiFUOeMMyvNBGXUuSsg-max.png" alt="" style={{ left: "1072px", top: "470px", width: "180px", height: "124.9px" }} loading="lazy" />
          </div>
          <div data-i="60" className="shot-caps cv-textcap">
            <p>Used horizontal scrolling for categories as a tradeoff to keep all post requirements on a single screen.</p>
            <p>Instead of discarding a duplicate report, users can repost the original and help it get more attention and add more details to the issue.</p>
          </div>
          <h3 data-i="61">Comparing ideas before choosing a direction</h3>
          <p data-i="62">Ideas are public, so residents can see different approaches to the same issue, compare them, and upvote the ones they find most practical. Rather than showing everything at once, I kept the page focused on a smaller set of ideas and bids. This made it easier to scan the options and understand what each one was proposing.</p>
          <div data-i="63" className="cv-ann shots wide cv-pair">
            <Img src="civio/KbPxrhryveX1HUIus49JBFvKzFM.webp" alt="Full incident detail page showing status, supporters, ideas and bids." loading="lazy" />
            <p className="cv-mnote">Show the issue status at a glance, whether it's not started, in progress, or still waiting for funding.</p>
            <p className="cv-mnote">An overall view of the issue, the supporters, idea given and bids.</p>
            <p className="cv-mnote">I worked with an assumption of around five ideas per issue. Approved ideas could then move into the bidding stage, where contractors submit proposals to take them forward.</p>
            <p className="cv-mnote">The CTA and supporting copy change based on the stage of the issue. A newly reported issue may have no ideas yet, another may already have ideas but no bids, while a more developed idea may have several bids to compare. The interface adapts to status of an issue instead of showing the same action every time to help users proceed</p>
            <span className="cv-device">
              <Img src="civio/dEq0JcHKpkvN5gkd3cDFcgXMxDU-hd.png" alt="Incident detail page shown on a device frame." loading="lazy" />
              <video className="cv-vid" src="/media/civio/83LJJgv4lbm0bT8Wn0vqrf1h9o.mp4" muted loop playsInline preload="auto" aria-label="Screen recording of the incident detail page"></video>
            </span>
            <Img className="cv-an" src="civio/8EeavGH56dbLHRYyHRhIbzKklHI.png" alt="" style={{ left: "441px", top: "74px", width: "190px", height: "96.6px" }} loading="lazy" />
            <Img className="cv-an" src="civio/KaKrxCa6Fcl3LehlS9aasNEOdE.png" alt="" style={{ left: "441px", top: "170px", width: "30px", height: "42.3px" }} loading="lazy" />
            <Img className="cv-an" src="civio/7tkJZY3goF3u3xwpmxtEXA3XdE-max.png" alt="" style={{ left: "441px", top: "319px", width: "190px", height: "79.1px" }} loading="lazy" />
            <Img className="cv-an" src="civio/nzGFNxQrBRpP2CkAbwF6hi22I5w.png" alt="" style={{ left: "371px", top: "536px", width: "69px", height: "12px" }} loading="lazy" />
            <Img className="cv-an" src="civio/Ae3mUSwHhdhM6nLNnFMABXqdH8.png" alt="" style={{ left: "440px", top: "461px", width: "185px", height: "162.5px" }} loading="lazy" />
            <Img className="cv-an" src="civio/t14u4nnx49dhzXZgJSwrJeN43OE.png" alt="" style={{ left: "439px", top: "744px", width: "185px", height: "265.2px" }} loading="lazy" />
            <Img className="cv-an" src="civio/KaKrxCa6Fcl3LehlS9aasNEOdE.png" alt="" style={{ left: "439px", top: "1009px", width: "45px", height: "63.4px" }} loading="lazy" />
          </div>
          <div data-i="64" className="shot-caps cv-textcap">
            <p>Show the issue status at a glance, whether it's not started, in progress, or still waiting for funding.</p>
            <p>An overall view of the issue, the supporters, idea given and bids.</p>
            <p>I worked with an assumption of around five ideas per issue. Approved ideas could then move into the bidding stage, where contractors submit proposals to take them forward.</p>
          </div>
          <div data-i="65" className="shot-caps cv-textcap">
            <p>The CTA and supporting copy change based on the stage of the issue. A newly reported issue may have no ideas yet, another may already have ideas but no bids, while a more developed idea may have several bids to compare. The interface adapts to status of an issue instead of showing the same action every time to help users proceed</p>
          </div>
          <div data-i="66" className="cv-ann shots tight cv-cta">
            <Img src="civio/6AsJoNx7gKaD4eCFlLglDACslDE-max.png" alt="CTA state: upvote idea and share idea." loading="lazy" />
            <p className="cv-mcap">
              <strong>Issue reported</strong>
              {' '}
              — when an issue is first reported, the goal is to build momentum around it. Upvotes increase its visibility in the community feed, while people can suggest possible ways to solve it.
            </p>
            <Img src="civio/Ik1NHwuH2EoWHGWdKIzXCoTnwY-max.png" alt="CTA state: upvote idea and view idea proposal." loading="lazy" />
            <p className="cv-mcap">
              <strong>Idea submitted</strong>
              {' '}
              — once an idea is submitted, it may not have contractor bids yet. Users can still upvote the idea, view its full plan, and continue discussing it with the community.
            </p>
            <Img src="civio/i3xlNn7x4n9t7ybMRKdmqgd9cVs-max.png" alt="CTA state: upvote idea and view bids." loading="lazy" />
            <p className="cv-mcap">
              <strong>Bids submitted</strong>
              {' '}
              — once verified contractors submit bids, users can view and compare them. If they are not ready to fund a bid, they can still support the idea by upvoting it.
            </p>
            <Img src="civio/YN0cLt6XQ0YcoYd9DKmeWlf1lNI-max.png" alt="CTA state: view progress." loading="lazy" />
            <p className="cv-mcap">
              <strong>Bid fully funded</strong>
              {' '}
              — once a contractor's bid is fully funded, the issue moves into execution. The selected contractor begins the work, and users can follow updates and track progress until completion.
            </p>
            <Img className="cv-an" src="civio/mqyCNIYr5iAYUZFmAFcagnlGM.png" alt="" style={{ left: "60px", top: "81px", width: "180px", height: "181px" }} loading="lazy" />
            <Img className="cv-an" src="civio/LMFXWEc3I5EpkU7Vl61bjVSMqdA.png" alt="" style={{ left: "360px", top: "81px", width: "181px", height: "181px" }} loading="lazy" />
            <Img className="cv-an" src="civio/ZVwirkiMotOr1CmeXQnjkR36JoE.png" alt="" style={{ left: "660px", top: "81px", width: "180px", height: "180px" }} loading="lazy" />
            <Img className="cv-an" src="civio/ImVrxnpGIhkIQeAZ8dV5nYhQP9o.png" alt="" style={{ left: "960px", top: "81px", width: "180px", height: "180px" }} loading="lazy" />
          </div>
          <div data-i="67" className="shot-caps cv-textcap">
            <p>
              <strong>Issue reported</strong>
              {' '}
              — when an issue is first reported, the goal is to build momentum around it. Upvotes increase its visibility in the community feed, while people can suggest possible ways to solve it.
            </p>
            <p>
              <strong>Idea submitted</strong>
              {' '}
              — once an idea is submitted, it may not have contractor bids yet. Users can still upvote the idea, view its full plan, and continue discussing it with the community.
            </p>
            <p>
              <strong>Bids submitted</strong>
              {' '}
              — once verified contractors submit bids, users can view and compare them. If they are not ready to fund a bid, they can still support the idea by upvoting it.
            </p>
            <p>
              <strong>Bid fully funded</strong>
              {' '}
              — once a contractor's bid is fully funded, the issue moves into execution. The selected contractor begins the work, and users can follow updates and track progress until completion.
            </p>
          </div>
          <h3 data-i="68">Letting verified contractors submit bids</h3>
          <p data-i="69">Once an idea is ready to move forward, verified organisations or contractors can submit a bid against it. Each bid includes the information people need to evaluate it, such as the cost, scope of work, timeline and supporting documents. This gives the community a clearer basis for comparing one proposal with another. The aim was to make form-filling feel less tedious, while still keeping the information structured and consistent.</p>
          <div data-i="70" className="shots tight">
            <Img src="civio/bKev86RpF5wa26QbtJUXYeRPly0.png" alt="Place your bid screen with a proposed cost." loading="lazy" />
            <Img src="civio/eDAY5JTpPNIFkYL7qSPZg7Aw5c.png" alt="Pre-conditions and post-conditions for the project." loading="lazy" />
            <Img src="civio/kBgnVqMr9y9lbfKQKS560P8fc.png" alt="Plan of action steps with time ranges." loading="lazy" />
            <Img src="civio/euTdAQOscO2I185M8L7yvHEXPCE.png" alt="Completed plan of action with described steps." loading="lazy" />
          </div>
          <h3 data-i="71">Comparing bids before funding one</h3>
          <p data-i="72">The community can review the available bids and decide which proposal they want to support. Funding stays tied to a specific bid, so people can see how much has been contributed and how much is still needed. If the bid does not reach its funding goal within the given period, the pledged amount is returned.</p>
          <div data-i="73" className="shots tight">
            <Img src="civio/8RDIcn0rS05t5jN47v1pHrfGPd8-hd.png" alt="Comparing two bids with credits raised and funding progress." loading="lazy" />
            <Img src="civio/C3gd8COUh4yM78HesKUEeldgQLY-hd.png" alt="Fund this campaign screen with contribution options." loading="lazy" />
            <Img src="civio/73quGlUBye1ssd0wL1Z8wNVTdzI.png" alt="Choosing a contribution amount with a numeric keypad." loading="lazy" />
            <Img src="civio/goamQhCi014pU8LYT3gJ8qPvnA.png" alt="Confirming a pledge of 3400 citizen credits." loading="lazy" />
          </div>
          <h3 data-i="74">Chat and collaboration</h3>
          <p data-i="75">Organisations can use chat to connect with volunteers for a specific activity, with the collaboration managed through Civio. If credits are involved, the organisation can split them with the volunteers contributing to the work.</p>
          <div data-i="76" className="shots tight">
            <Img src="civio/aaPZyJyGxKSN5hxDHTN9pPS0-hd.png" alt="Chat request from an organisation to a volunteer." loading="lazy" />
            <Img src="civio/bT5Ee8tozjzVudZ4I7e3pdXo-hd.png" alt="Conversation about material costs for a park cleanup." loading="lazy" />
            <Img src="civio/WmaCnpIWDNY8sBQzWscKg916vMI-hd.png" alt="Collaboration request with a 40 percent credit split." loading="lazy" />
            <Img src="civio/PHwTW6wwrCABCTD39Tkc4Hqw-hd.png" alt="Accepted collaboration request." loading="lazy" />
          </div>
          <h3 data-i="77">Gamification to increase civic participation</h3>
          <p data-i="78">
            Citizens can earn
            {' '}
            <strong>Civio Coins or Civio points</strong>
            {' '}
            through meaningful contributions, both on the platform and in their neighbourhood. This could include reporting issues, contributing to local initiatives or taking part in volunteer drives.
          </p>
          <p data-i="79">A community leaderboard adds a layer of friendly competition by recognising people who consistently contribute. The idea was to create a simple loop: do something useful for your community, get recognised for it, and earn something useful in return.</p>
          <div data-i="80" className="shots tight">
            <Img src="civio/99A4bSNUGH4cL6OsmWakiUZFrXQ-hd.png" alt="Community leaderboard with reporting champs and bid champions." loading="lazy" />
            <Img src="civio/QyF1hVKa6xJMHJyaBAat1qq5xU-hd.png" alt="Market screen showing the coin balance and ways to earn." loading="lazy" />
            <Img src="civio/JdVHxFRGdBKFprVdmVX81gvbd1Q-hd.png" alt="Activity screen with challenges to support causes." loading="lazy" />
            <Img src="civio/SiAvZbLbYyCNEh4bUZi6Mieue3Q-hd.png" alt="Vouchers that can be redeemed with earned coins." loading="lazy" />
          </div>
          <h3 data-i="81">Illustrations generated</h3>
          <p data-i="82" className="cw">I wanted Civio to feel approachable without losing trust. A very formal, government-style visual language felt too heavy for a product that depends on people regularly participating, sharing ideas, and supporting local issues. So I chose soft gradient flat-vector illustrations. The style adds warmth and personality without making the product feel childish, and it still has the polished, reassuring quality commonly seen in fintech products.</p>
          <p data-i="83">These were generated using a mix of Visual electric and ChatGPT.</p>
          <figure data-i="84" className="zoom">
            <Img src="civio/1IMeM09D4KgkdDDG5aJ7skwSc4o-max.png" alt="A grid of soft gradient flat-vector illustrations used across Civio." loading="lazy" />
          </figure>
          <h2 data-i="85">Current status</h2>
          <p data-i="86">Civio is a fairly large product from a development point of view, so shipping everything at once was not realistic.</p>
          <p data-i="87">After discussions across product and engineering, we decided to break the product into phases. This helped us prioritise the core flows first and keep the scope manageable for development. The latest designs have now been handed off and the product is currently being built by the team.</p>
          <h2 data-i="88">Next steps</h2>
          <p data-i="89">Once development and UAT are complete, the next step is to test the product with users and understand how the key flows perform.</p>
          <p data-i="90">We also plan to run structured A/B tests where relevant, especially around areas where we made assumptions during the design process. The goal is to use that data to refine the experience rather than treat the current design as final.</p>
        </div>
        <NextCase href="fetchr.html" title="Fetchr" icon="icon-fetchr-max.png" />
      </main>
    </>
  );
}
