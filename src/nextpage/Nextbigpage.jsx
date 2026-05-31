
import { Features } from 'tailwindcss'
import image1 from './images/image1.jpg'
import image2 from './images/image2.jpg'
import image3 from './images/image3.jpg'
import mystyle from './nextpage.module.css'
import great from './images/great.svg'
import instant from './images/instant.svg'
import hasal from './images/hashle.svg'
import sell from './images/sell.svg'
import objimage1 from './images/objimage1.jpg'
import objimage2 from './images/objimage2.jpg'
import objimage3 from './images/objimage3.jpg'
import carimage from './images/carimage.png'
import carimage2 from './images/carimage2.png'

const Nextbigpage = () => {

  const text = {
    fontFamily: "sans-serif",
    margin: "10px 60px",
    padding: "20px 0px",
    maxWidth: "1354px",
    margin: "auto",
    padding: "10px 50px"

  }
  const cssul = {

    display: "flex",
    flexWrap: "wrap",
    margin: "0px",
    listStyleType: "none",
    padding: "0px",
    width: "100%",
    justifyContent: "space-around"
  }
  const cssli = {

    marginRight: "24px",
    marginBottom: "24px",
    padding: "0",
    borderRadius: "10px",
    boxShadow: " 0 10px 10px -5px rgba(0, 0, 0, 0.3), -5px 0 10px -5px rgba(0, 0, 0, 0.2), 5px 0 10px -5px rgba(0, 0, 0, 0.2)"
  }

  const cssimages = {
    top: "0",
    right: "0",
    bottom: "0",
    left: "0",
    borderRadius: "10px 10px 0px 0px",
    height: "250px",
    width: "370px"
  }
  const section1 = {

  }
  const cssimageparagraph = {
    width: "303px",
    opacity: "0.7"
  }
  const cardcontent = {
    padding: "15px",
    position: "relative",
  }
  const cssnumber = {
    position: "absolute",
    borderRadius: "100px",
    width: "35px",
    padding: "25px",
    bottom: "90px",
    backgroundColor: "white",
    color: "rgb(209 232 255)"
  }
  const cssimageheading = {
    opacity: "0.7"
  }
  const lineheightparagraph = {
    lineHeight: "1.2",
    opacity: "0.7"
  }


  const table = ["Feature", "Cars24", "Local Broker / Individual"]
  const tabledata = [
    {
      Features: "Price Discovery",
      cars24: "Pan-India Auction (Best Price)",
      local: "Single Buyer (Low-balling)"
    },
    {
      Features: "Payment Speed",
      cars24: "Instant Bank Transfer",
      local: "Multiple visits/Check delays"
    },
    {
      Features: "RC Transfer",
      cars24: "Free & Managed by Experts",
      local: "You have to follow up repeatedly"
    },
    {
      Features: "Legal Safety",
      cars24: "Seller Kavach Protection",
      local: "High risk of post-sale liability"
    }

  ]
  const cards = [
    {
      cardimage: great,
      text: "Great price",
      paraggraph: "Largest dealer network + Smart AI Pricing Engine = great deal for your car"
    },
    {
      cardimage: instant,
      text: "Instant payment",
      paraggraph: "The amount is transferred directly to your bank account within minutes  "
    },
    {
      cardimage: hasal,
      text: "Hassle-free documentation",
      paraggraph: "Documentation and RC transfers can take months! We’ll handle it all"
    },
    {
      cardimage: sell,
      text: "Sell from anywhere",
      paraggraph: "From inspection to payment, everything right from your doorstep!"
    }
  ]

  const custermarimages = [
    {
      images: objimage1,
      headin1: "Professional and Courteous Staff",
      para1: "The staff at Cars24 were incredibly polite and professional throughout the entire process. I got a fair price, and the whole transaction was completed seamlessly",
      heading2: "Anuj Barsaley",
      para2: "Sold Maruti Suzuki BREZZA, Pune"

    },
    {
      images: objimage2,
      headin1: "Professional and Courteous Staff",
      para1: "The staff at Cars24 were incredibly polite and professional throughout the entire process. I got a fair price, and the whole transaction was completed seamlessly",
      heading2: "Anuj Barsaley",
      para2: "Sold Maruti Suzuki BREZZA, Pune"

    },
    {
      images: objimage3,
      headin1: "Professional and Courteous Staff",
      para1: "The staff at Cars24 were incredibly polite and professional throughout the entire process. I got a fair price, and the whole transaction was completed seamlessly",
      heading2: "Anuj Barsaley",
      para2: "Sold Maruti Suzuki BREZZA, Pune"

    }

  ]
  return (
    <>
      <div style={text}>
        <div className={mystyle.opacity}>

          <h1>Process of selling used car</h1>
          <div style={section1}>
            <ul style={cssul}>
              <li style={cssli} ><div><img style={cssimages} src={image1} alt="" /><div style={cardcontent} ><h1 style={cssnumber}>01</h1><h2 style={cssimageheading}>Get price online</h2><p style={cssimageparagraph}>Answer some questions about your car to help us understand its condition</p></div></div></li>
              <li style={cssli}><div><img style={cssimages} src={image2} alt="" /><div style={cardcontent} ><h1 style={cssnumber}>02</h1><h2 style={cssimageheading}>Car inspection</h2><p style={cssimageparagraph}>Our car expert will physically verify your car’s condition and give you the final offer</p></div></div></li>
              <li style={cssli}><div><img style={cssimages} src={image3} alt="" /><div style={cardcontent} ><h1 style={cssnumber}>03</h1><h2 style={cssimageheading}>Car pick up & payment</h2><p style={cssimageparagraph}>We will transfer the amount directly to your bank account before your car is picked up</p></div></div></li>
            </ul>
          </div>
          <h1>Why sell car to Cars24?</h1>
          <p style={lineheightparagraph}>
            When you decide to sell your car, you shouldn't have to choose between a great price and a seamless experience. Most people looking to sell old car models face frustrating low-ball offers from local dealers, deal with endless phone calls from strangers, and the anxiety of ownership transfer.<br />
            At Cars24, we’ve fixed the broken traditional market. With the help of our AI-powered pricing engine, we ensure you receive an accurate initial estimate when you sell your vehicle online. Furthermore, a thorough inspection can bring up a complete health report of your car. A pan-India live auction then ensures that your car’s price is decided by the market instead of a single person.<br />
            Our network of over 20,000+ verified dealers across 1500+ cities will bid for your car. When you sell a car online, this competitive bidding naturally increases the price of your old car. Ultimately, it is the result of current market trends and demand dynamics that you get a final price which reflects the real market value. You can sell used cars, from hatchbacks to premium SUVs, we handle the heavy lifting so you can focus on your next journey</p>
          <h1>How to Sell Car Online - Step-By-Step Process</h1>
          <p>We've designed our process to be All in a Day’s Work. So if you’ve had the thought, how can I sell my car online, here’s a breakdown of the process for you.</p>
          <h2>Step 1 - Instant Valuation</h2>
          <p>Enter your car’s registration number and details, such as make and model, variant, location, odometer reading, year purchased, general condition, etc., to get a data-backed initial used car valuation estimate.</p>
          <h2>Step 2 - Free Doorstep Inspection</h2>
          <p>Schedule a visit at your convenience. A Cars24 expert will conduct a professional 300-point checkup to verify the condition of your second hand car.</p>
          <h2>Step 3 - Document Verification</h2>
          <p>Our representative will verify all the documents and paperwork related to the car. This helps in providing a better final offer.</p>
          <h2>Step 4 - Live Auction</h2>
          <p>Your car is listed in our exclusive auction, where thousands of dealers bid against each other. This competition is why we can offer the best price when you sell car online.</p>
          <h2>Step 5 - Final Offer</h2>
          <p>Once the live bidding is completed, we will present you with a final offer. This offer will not be binding, and if you wish to step back, you can do so without incurring any cost.</p>
          <h2>Step 6 - Instant Payment</h2>
          <p>Once you accept the final offer, we will transfer the amount to your chosen bank account immediately.</p>
          <h2>Step 7 - Seller Kavach Protection</h2>
          <p>Stay absolutely safe with Seller Kavach and avoid any legal and financial risks.</p>
          <h2>Step 8 - RC Transfer and Documentation</h2>
          <p>Get free RC transfer and support for all the paperwork related to the car.</p>
          <h2>Step 9 - Customer-centric support</h2>
          <p>If you feel anything going out of hand, feel free to connect with us. We will solve all your issues.</p><br /><br /><br />


          <h1>What Determines the Value of a Used Car?</h1>
          <p>A frequent question that comes to the mind of people is - how will I get the best price when I sell my car online? There is no simple answer, but to get the highest possible offer when you sell your car, many things are involved. Here are the factors which affect the final price of a used car.</p>

          <table border={1} className={mystyle.tablespace}>
            <tr className={mystyle.tablespace}>
              <th className={mystyle.tablespace}>Factor</th>
              <th className={mystyle.tablespace}>How it impact value</th>
            </tr>
            <tr className={mystyle.tablespace}>
              <th className={mystyle.tablespace}>Service History</th>
              <td className={mystyle.tablespace}>A documented service record can increase the price of a used car by up to 10%.</td>
            </tr>

            <tr className={mystyle.tablespace}>
              <th className={mystyle.tablespace}>Odometer Reading</th>
              <td className={mystyle.tablespace}>Lower mileage generally commands a premium, but consistent maintenance matters more</td>
            </tr>

            <tr className={mystyle.tablespace}>
              <th className={mystyle.tablespace}>Body Type & Colour</th>
              <td className={mystyle.tablespace}>White and Silver cars often have higher resale value due to mass-market demand.</td>
            </tr>

            <tr className={mystyle.tablespace}>
              <th className={mystyle.tablespace}>Ownership Status</th>
              <td className={mystyle.tablespace}>First-owner cars are the easiest to sell vehicle online at top-tier prices.</td>
            </tr>
          </table>
          <h1>When is the Best Time to Sell My Car?</h1>
          <p>When the timing for selling your car online is correct, you tend to benefit from better price offers. If you are planning to sell second hand car models, keep these gold windows in mind.</p>
          <ol>
            <li className={mystyle.orderlistli}><b>Before the New Year</b> - Avoid adding another year to your old car, which happens every January 1st.</li><br />
            <li className={mystyle.orderlistli}><b>During Festive Season</b> - Demand for used vehicles peaks during festive seasons, such as Diwali, making it the perfect time to sell second hand cars. Festive offers,<br />exchange bonuses or loyalty bonuses will provide the best value for used cars during these times.</li><br />
            <li className={mystyle.orderlistli}><b>Before 50,000 KMs </b>- 50,000 km is a major mileage milestone. Cars with odometer readings over 50,000 km usually have a lower perceived value. So, sell your car before it hits this milestone.</li>
          </ol>
          <h1>Comparison - Why Choose Cars24 Over Local Brokers?</h1>

          <table border={1} className={mystyle.tablespace}>
            <thead className={mystyle.tablespace}>
              {
                table.map((item, index) => (
                  <th className={mystyle.tablespace} key={index}>{item}</th>
                ))
              }
            </thead>

            <tbody>
              {
                tabledata.map((item, index) => (
                  <tbody className={mystyle.tablespace} key={index}>
                    <th className={mystyle.tablespace}>{item.Features}</th>
                    <td className={mystyle.tablespace}>{item.cars24}</td>
                    <td className={mystyle.tablespace}>{item.local}</td>
                  </tbody>
                ))
              }
            </tbody>

          </table>
          <p>Choosing to sell 2nd hand car through Cars24 means you are choosing the security of a national brand with the speed of a digital-first platform. We believe that to sell car online should be as easy as ordering a meal, fast, fair, and completely transparent.</p>
          <h1>How does Cars24 offer the best price for your car?</h1>
          <p>At Cars24, we combine intensive data analytics and live competition to provide the best possible market price for your car. Our unique live-auction model ensures more bids and better value for old vehicles every time.</p>
          <ol>
            <li><b>20,000+ Verified Dealers</b> - India’s largest dealer network across 1500+ cities competes to bid for your car, driving up price based on real market demand.</li><br />
            <li><b>Pan-India Auction Model</b> - Dealers from across the country can participate, not just your local market, maximising competition and price.</li><br />
            <li><b>AI-Powered Valuation</b> - Backed by 10 lakh+ transactions since 2015, our intelligent pricing engine uses real-time market data for precise initial valuation.</li><br />
            <li><b>Flexible Selling Options</b> - You can also choose an instant sale through live auction or list directly for end buyers. Both options come with the safety of Cars24 <br /> Seller Kavach. India's only online used car platform that offers both options, together with the safety net of Kavach</li>
          </ol>
          <h1>Benefits of Choosing Cars24 to Sell Your Used Car Online</h1>
          <p>Here are the ultimate benefits that you get when you choose Cars24 to sell car.</p>
          <ol>
            <li><b>Ease and convenience</b> - Just enter your car details to start the car selling process right from your home. Skip the hassle of listing, negotiating, and dealing with strangers</li><br />
            <li><b>Car Inspection</b> - Get a free 300-point car inspection and unveil truth health of your car</li><br />
            <li><b>Competitive bidding </b>- Get the best market price reflecting real-time market trends</li><br />
            <li><b>Doorstep service</b> - From inspection to pickup, we come to you</li><br />
            <li><b>Secure and quick payment </b>- The amount is transferred directly to your chosen bank account</li><br />
            <li><b>Transparency</b> - Experience complete transparency in pricing and process</li><br />
            <li><b>RC transfer and documentation</b> - We take care of the hectic paperwork tasks so you don’t have to</li><br />
            <li><b>Safe & Trustworthy</b> - Lakhs of customers trust Cars24 for selling their car online without hassle</li>
          </ol>
          <h1>Seller Kavach - Complete Legal Peace of Mind</h1>
          <p style={lineheightparagraph}>The biggest risk when you sell 2nd hand car units is the RC transfer period. The transfer of the registration certificate in the buyer’s name can take months. During this period, the seller remains the legal owner of the vehicle and will be liable for any traffic violation challans, police complaints, illegal misuse of the vehicle, accident claims, court summons, etc. <br />

            Cars24 Seller Kavach has been designed to protect the sellers and remove them from any legal or financial liabilities attached to the vehicle after it has been sold. Seller Kavach is a one-of-a-kind protection policy which is revolutionary in the Indian used car market. While other platforms might leave you in a legal grey area, we ensure that your decision to sell your car to us is 100% risk-free.</p>
          <h1>Documents Required to Sell Car</h1>
          <p>At Cars24, you can sell your car within 24-hours. However, there are certain documents that you have to keep handy for a smooth process. When you sell vehicle online with us, our experts help you organise these documents during the doorstep evaluation.</p>
          <h1>1. Mandatory Vehicle Documents</h1>
          <p>These are the core papers required by the RTO to sell car legally in India.</p>
          <ol>
            <li><b>Original Registration Certificate (RC)</b> - The most critical document to sell used car units. If your RC is lost, we can assist in applying for a duplicate.</li><br />
            <li><b>Valid Car Insurance - An active policy</b> (at least Third-Party) is mandatory for the ownership transfer.</li><br />
            <li><b>Pollution Under Control (PUC) Certificate</b> - Ensures your second hand car meets national emission standards.</li><br />
          </ol>
          <h1>2. Individual Identity & Address Proof</h1>
          <p>pTo sell your vehicle online securely, you must verify your identity to prevent fraudulent transactions.</p>
          <ol>
            <li><b>PAN Card - </b> -Mandatory for the bank transfer of your car's sale proceeds.</li><br />
            <li><b>Aadhaar Card / Voter ID / Passport </b> (at least Third-Party) is mandatory for the ownership transfer.</li><br />
            <li><b>Passport Size Photographs </b> - Ensures your second hand car meets national emission standards.</li><br />
          </ol>
          <h1>3. RTO Forms (The Paperwork We Handle for You)</h1>
          <p>With Cars24 at your back, you don't need to visit the RTO. We provide and process these forms when you sell a car online through our platform.</p>
          <ol>
            <li><b>Form 29 & 30 -  </b>The official notice and report of ownership transfer.</li><br />
            <li><b>Form 28 (NOC) - </b> (at least Third-Party) is mandatory for the ownership transfer.</li><br />
            <li><b>Form 35 & Bank NOC  </b> If you are looking to sell old car models that still have an active loan, this form removes the "Hypothecation" (HP) from your RC.  .</li><br />
          </ol>
          <h1>4. Value-Boosters (Optional but Recommended)</h1>
          <p>Here are the documents and items that will help you fetch a higher price for your used car.</p>
          <ol>
            <li><b>Service History/Booklet </b>Service History/Booklet</li><br />
            <li><b>Duplicate Spare Keys</b>  Can add significant value to the final offer.</li><br />
            <li><b>Original Purchase Invoice </b> Helps in verifying the exact variant and manufacturing date.</li><br />
          </ol>
          <div className={mystyle.flexcards}>
            {
              cards.map((item, index) => (
                <div className={mystyle.cards} key={index}>
                  {<img className={mystyle.cardcontent} src={item.cardimage} />}
                  {<h3 className={mystyle.cardcontent} >{item.text}</h3>}
                  {<p className={mystyle.cardcontent} >{item.paraggraph}</p>}
                </div>
              ))
            }
          </div>
        </div>
        <h1>10 Lakh+ happy customers</h1>
        <div className={mystyle.flexobjcard} >
          {custermarimages.map((item, index) => (
            <div className={mystyle.objimagesbox} key={index}>
              {<img className={mystyle.objimage} src={item.images} />}
              <div style={{ padding: "20px" }}>
                {<h3>{item.headin1}</h3>}
                {<p style={{ opacity: "0.7", marginBottom: "50px" }}>{item.para1}</p>}
                {<h4>{item.heading2}</h4>}
                {<p style={{ opacity: "0.7" }}>{item.para2}</p>}
              </div>
            </div>
          ))}
        </div>

      </div>
      <div className={mystyle.pinkbox}>
        <div className={mystyle.pinkimagebox}>
          <h1 className={mystyle.pinkboxheading}>Documents required to sell used cars online?</h1>
          <img className={mystyle.carimage} src={carimage} alt="" />
          <p className={mystyle.pinkboxpara}></p>
        </div>
        <div className={mystyle.pinkboxcontent}>
          <p><b>Ownership:</b> Original RC, Purchase Invoice (Optional)</p>
          <p><b>Legal:</b> Insurance, PUC, Form 29, Form 30</p>
          <p><b>Personal:</b> PAN Card, Aadhaar Card, 2 Photos</p>
          <p><b>Financial:</b> Bank NOC / Form 35 (If car is on loan)</p>
          <a href="#" className={mystyle.getcarprice}><b>GET CAR PRICE  &gt; </b></a>
        </div>
        

      </div>
       <div className={mystyle.pinkbox}>
        <div className={mystyle.pinkimagebox}>
          <h1 className={mystyle.pinkboxheading}>Tips to sell used cars</h1>
          <img className={mystyle.carimage} src={carimage2} alt="" />
          <p className={mystyle.pinkboxpara}></p>
        </div>
        <div className={mystyle.pinkboxcontent}>
          <p><b>Ownership:</b> Original RC, Purchase Invoice (Optional)</p>
          <p><b>Legal:</b> Insurance, PUC, Form 29, Form 30</p>
          <p><b>Personal:</b> PAN Card, Aadhaar Card, 2 Photos</p>
          <p><b>Financial:</b> Bank NOC / Form 35 (If car is on loan)</p>
          <a href="#" className={mystyle.getcarprice}><b>GET CAR PRICE  &gt; </b></a>
        </div>
        

      </div>
    </>
  )
}

export default Nextbigpage
