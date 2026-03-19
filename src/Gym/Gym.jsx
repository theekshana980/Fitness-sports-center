import React, { useState } from "react";
import "./Gym.css";

export const Gym = ({ className, ...props }) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSend = () => {
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };
  return (
    <div className={"gym " + className}>
      <div
        className="hero-section"
        id="home"
        style={{
          background: "url(hero-section0.png) center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="rectangle-52"></div>
        <div className="frame-274">
          <div className="frame-178">
            <div className="home" style={{ cursor: "pointer" }} onClick={() => document.getElementById("home").scrollIntoView({ behavior: "smooth" })}>Home </div>
            <div className="about" style={{ cursor: "pointer" }} onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}>About </div>
            <div className="services" style={{ cursor: "pointer" }} onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}>Services </div>
            <div className="contact" style={{ cursor: "pointer" }} onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>Contact </div>
          </div>
          <div className="frame-273" style={{ cursor: "pointer", zIndex: 100, position: "relative" }} onClick={() => { document.getElementById("contact").scrollIntoView({ behavior: "smooth" }); }}>
            <div className="join-now" style={{ cursor: "pointer" }}>Join Now </div>
          </div>
        </div>
        <img className="ellipse-12" src="ellipse-120.png" />
        <div className="rectangle-51"></div>
        <div className="frame-278">
          <div className="frame-275">
            <div className="unleashyourpower">
              <span>
                <span className="unleashyourpower-span">UNLEASH YOUR </span>
                <span className="unleashyourpower-span2">POWER</span>
              </span>{" "}
            </div>
            <div className="welcome-to-fitness-sports-center-state-of-the-art-equipment-expert-trainers-and-a-community-that-pushes-you-beyond-limits-est-2023">
              Welcome to Fitness Sports Center — state-of-the-art equipment,
              expert trainers, and a community that pushes you beyond limits.
              Est. 2023.{" "}
            </div>
          </div>
          <div className="frame-277">
            <div className="frame-276">
              <div className="frame-86" style={{ cursor: "pointer" }} onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}>
                <div className="get-started">Get Started </div>
              </div>
            </div>
            <div className="frame-87">
              <div className="twitter-1">
                <img className="clip-path-group" src="clip-path-group0.svg" />
              </div>
              <div className="facebook-1">
                <img className="clip-path-group2" src="clip-path-group1.svg" />
              </div>
              <div className="instagram-1">
                <img className="clip-path-group3" src="clip-path-group2.svg" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="stats">
        <div className="frame-103">
          <div className="years-of-service">Years of Service </div>
          <div className="_5">5+ </div>
        </div>
        <div className="frame-104">
          <div className="certified-trainers">Certified Trainers </div>
          <div className="_10">10+ </div>
        </div>
        <div className="frame-106">
          <div className="happy-members">Happy Members </div>
          <div className="_786">786+ </div>
        </div>
        <div className="frame-105">
          <div className="customer-satisfaction">Customer Satisfaction </div>
          <div className="_95">95% </div>
        </div>
      </div>
      <div className="about-section" id="about">
        <div className="frame-301">
          <div className="frame-180">
            <div className="why-choose-us">Why Choose Us </div>
            <div className="exercise-is-defined-as-any-physical-activity-that-makes-your-muscles-work-and-requires-your-body-to-burn-calories">
              Exercise is defined as any physical activity that makes your
              muscles work and requires your body to burn calories.{" "}
            </div>
          </div>
          <div className="frame-300">
            <div className="frame-281">
              <div className="frame-195">
                <div className="group-21">
                  <div className="rectangle-32"></div>
                  <img
                    className="equipment-gym-03"
                    src="equipment-gym-030.svg"
                  />
                </div>
                <div className="frame-194">
                  <div className="improved-physical-health">
                    Improved Physical Health{" "}
                  </div>
                  <div className="regular-exercise-can-lead-to-enhanced-cardiovascular-health-stronger-muscles-and-bones-improved-flexibility-and-increased-endurance">
                    Regular exercise can lead to enhanced cardiovascular health,
                    stronger muscles and bones, improved flexibility, and
                    increased endurance.{" "}
                  </div>
                </div>
              </div>
              <div className="frame-196">
                <div className="group-24">
                  <div className="rectangle-32"></div>
                  <img className="award-02" src="award-020.svg" />
                </div>
                <div className="frame-194">
                  <div className="enhanced-mental-health">
                    Enhanced Mental Health{" "}
                  </div>
                  <div className="exercise-releases-endorphins-often-referred-to-as-the-feel-good-hormones-which-can-elevate-mood-and-reduce-feelings-of-stress">
                    Exercise releases endorphins, often referred to as the
                    &#039;feel-good&#039; hormones, which can elevate mood and
                    reduce feelings of stress,{" "}
                  </div>
                </div>
              </div>
              <div className="frame-196">
                <div className="group-23">
                  <div className="rectangle-32"></div>
                  <img className="yoga-mat" src="yoga-mat0.svg" />
                </div>
                <div className="frame-194">
                  <div className="increased-energy-levels">
                    Increased Energy Levels{" "}
                  </div>
                  <div className="regular-physical-activity-improves-blood-circulation-and-oxygen-delivery-to-the-body-resulting-in-increased-energy-levels-and-reduced-fatigue">
                    Regular physical activity improves blood circulation and
                    oxygen delivery to the body, resulting in increased energy
                    levels and reduced fatigue{" "}
                  </div>
                </div>
              </div>
            </div>
            <div className="frame-193">
              <img className="rectangle-30" src="rectangle-300.png" />
              <div className="frame-192">
                <img className="rectangle-302" src="rectangle-301.png" />
                <img className="rectangle-31" src="rectangle-310.png" />
              </div>
            </div>
          </div>
        </div>
        <div className="rectangle-53"></div>
        <div className="rectangle-54"></div>
        <div className="rectangle-55"></div>
      </div>
      <div className="our-program">
        <div className="frame-282">
          <div className="group-36">
            <img className="rectangle-34" src="rectangle-340.png" />
            <img className="rectangle-35" src="rectangle-350.png" />
          </div>
          <div className="frame-280">
            <div className="frame-1802">
              <div className="frame-180">
                <div className="are-you-looking-for-a-mentor">
                  Are you looking for a Mentor?{" "}
                </div>
                <div className="coaches">Coaches </div>
              </div>
              <div className="stronger-version-of-yourself-we-are-dedicated-to-empowering-you-on-this-transformative-journey-with-our-state-of-the-art-facilities-regardless-of-your-fitness-level-or-goals">
                stronger version of yourself. We are dedicated to empowering you
                on this transformative journey with our state-of-the-art
                facilities, regardless of your fitness level or goals.{" "}
              </div>
            </div>
            <div className="frame-862" style={{ cursor: "pointer" }} onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}>
              <div className="explore-more">Explore More </div>
            </div>
          </div>
        </div>
      </div>
      <div className="our-trainers">
        <div className="frame-283">
          <div className="frame-1803">
            <div className="meet-our-trainers">Meet Our Trainers </div>
            <div className="lorem-ipsum-dolor-sit-amet-consectetur-adipiscing-elit-sed-do-eiusmod-tempor-incididunt-ut-labore-et">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et{" "}
            </div>
          </div>
          <div className="frame-284">
            <div className="frame">
              <img className="frame2" src="frame1.png" />
              <img className="frame3" src="frame2.png" />
              <img className="frame2" src="frame3.png" />
            </div>
            <div className="frame">
              <img className="frame3" src="frame5.png" />
              <img className="frame2" src="frame6.png" />
              <img className="frame3" src="frame7.png" />
            </div>
          </div>
        </div>
      </div>
      <div
        className="services-section"
        id="services"
        style={{
          background: "url(services-section0.png) center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="rectangle-56"></div>
        <div className="frame-299">
          <div className="frame-288">
            <div className="frame-180">
              <div className="pricing-plan">Pricing Plan </div>
              <div className="join-today">Join Today </div>
            </div>
            <div className="frame-287">
              <div className="frame-286">
                <div className="monthly">Monthly </div>
              </div>
              <div className="frame-285">
                <div className="yearly">Yearly </div>
              </div>
            </div>
          </div>
          <div className="frame-298">
            <div className="frame-294">
              <div className="frame-292">
                <div className="frame-216">
                  <div className="frame-215">
                    <div className="beginner-plan">Beginner Plan </div>
                    <div className="frame-289">
                      <div className="rs-2000">Rs.2000 </div>
                      <div className="frame-290">
                        <div className="month">/ Month </div>
                      </div>
                    </div>
                  </div>
                  <div className="flexible-membership-options-designed-to-help-you-reach-your-fitness-goals-no-matter-where-you-are-in-your-journey">
                    Flexible membership options designed to help you reach your
                    fitness goals, no matter where you are in your journey.{" "}
                  </div>
                </div>
                <div className="frame-291">
                  <div className="frame-217">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-02" src="tick-020.svg" />
                    </div>
                    <div className="locker-room-shower-access">
                      Locker Room &amp; Shower Access{" "}
                    </div>
                  </div>
                  <div className="frame-221">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-022" src="tick-021.svg" />
                    </div>
                    <div className="access-to-all-standard-gym-equipment">
                      Access to All Standard Gym Equipment{" "}
                    </div>
                  </div>
                  <div className="frame-218">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-023" src="tick-022.svg" />
                    </div>
                    <div className="_1-free-fitness-assessment">
                      1 Free Fitness Assessment{" "}
                    </div>
                  </div>
                  <div className="frame-220">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-024" src="tick-023.svg" />
                    </div>
                    <div className="basic-workout-orientation">
                      Basic Workout Orientation{" "}
                    </div>
                  </div>
                </div>
              </div>
              <div className="frame-293" style={{ cursor: "pointer" }}>
                <div className="choose-plan">Choose Plan </div>
              </div>
            </div>
            <div className="frame-295">
              <div className="frame-292">
                <div className="frame-216">
                  <div className="frame-215">
                    <div className="standard-plan">Standard Plan </div>
                    <div className="frame-289">
                      <div className="rs-3000">Rs.3000 </div>
                      <div className="frame-290">
                        <div className="month2">/ Month </div>
                      </div>
                    </div>
                  </div>
                  <div className="select-the-perfect-plan-that-fits-your-lifestyle-and-start-your-transformation-today">
                    Select the perfect plan that fits your lifestyle and start
                    your transformation today.{" "}
                  </div>
                </div>
                <div className="frame-291">
                  <div className="frame-217">
                    <div className="frame-46">
                      <div className="ellipse-52"></div>
                      <img className="tick-025" src="tick-024.svg" />
                    </div>
                    <div className="all-beginner-plan-features-included">
                      All Beginner Plan Features Included{" "}
                    </div>
                  </div>
                  <div className="frame-221">
                    <div className="frame-46">
                      <div className="ellipse-52"></div>
                      <img className="tick-026" src="tick-025.svg" />
                    </div>
                    <div className="access-to-group-fitness-classes">
                      Access to Group Fitness Classes{" "}
                    </div>
                  </div>
                  <div className="frame-222">
                    <div className="frame-46">
                      <div className="ellipse-52"></div>
                      <img className="tick-027" src="tick-026.svg" />
                    </div>
                    <div className="personalized-workout-schedule">
                      Personalized Workout Schedule{" "}
                    </div>
                  </div>
                  <div className="frame-218">
                    <div className="frame-46">
                      <div className="ellipse-52"></div>
                      <img className="tick-028" src="tick-027.svg" />
                    </div>
                    <div className="_24-7-gym-access">24/7 Gym Access </div>
                  </div>
                  <div className="frame-220">
                    <div className="frame-46">
                      <div className="ellipse-52"></div>
                      <img className="tick-029" src="tick-028.svg" />
                    </div>
                    <div className="swimming-pool-access">
                      Swimming Pool Access{" "}
                    </div>
                  </div>
                </div>
              </div>
              <div className="frame-2932" style={{ cursor: "pointer" }}>
                <div className="choose-plan">Choose Plan </div>
              </div>
            </div>
            <div className="frame-297">
              <div className="frame-292">
                <div className="frame-216">
                  <div className="frame-215">
                    <div className="premium-plan">Premium Plan </div>
                    <div className="frame-289">
                      <div className="rs-5000">Rs.5000 </div>
                      <div className="frame-290">
                        <div className="month">/ Month </div>
                      </div>
                    </div>
                  </div>
                  <div className="affordable-and-transparent-pricing-with-no-hidden-fees-all-the-tools-you-need-to-stay-fit">
                    Affordable and transparent pricing with no hidden fees. All
                    the tools you need to stay fit.{" "}
                  </div>
                </div>
                <div className="frame-291">
                  <div className="frame-217">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-0210" src="tick-029.svg" />
                    </div>
                    <div className="all-standard-plan-features-included">
                      All Standard Plan Features Included{" "}
                    </div>
                  </div>
                  <div className="frame-223">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-0211" src="tick-0210.svg" />
                    </div>
                    <div className="one-on-one-personal-training">
                      One-on-One Personal Training{" "}
                    </div>
                  </div>
                  <div className="frame-221">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-0212" src="tick-0211.svg" />
                    </div>
                    <div className="customized-nutrition-diet-plan">
                      Customized Nutrition &amp; Diet Plan{" "}
                    </div>
                  </div>
                  <div className="frame-222">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-0213" src="tick-0212.svg" />
                    </div>
                    <div className="steam-sauna-bath-access">
                      Steam &amp; Sauna Bath Access{" "}
                    </div>
                  </div>
                  <div className="frame-218">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-0214" src="tick-0213.svg" />
                    </div>
                    <div className="monthly-progress-tracking-report">
                      Monthly Progress Tracking Report{" "}
                    </div>
                  </div>
                  <div className="frame-220">
                    <div className="frame-46">
                      <div className="ellipse-5"></div>
                      <img className="tick-0215" src="tick-0214.svg" />
                    </div>
                    <div className="exclusive-gym-merchandise">
                      Exclusive Gym Merchandise{" "}
                    </div>
                  </div>
                </div>
              </div>
              <div className="frame-293" style={{ cursor: "pointer" }}>
                <div className="choose-plan">Choose Plan </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opinions">
        <div className="frame-2992">
          <div className="frame-288">
            <div className="frame-180">
              <div className="reviews">Reviews </div>
              <div className="your-opinions">Your Opinions </div>
            </div>
            <div className="frame-86">
              <div className="your-opinions2">+ Your Opinions </div>
            </div>
          </div>
          <div className="frame-225">
            <div className="group-51">
              <img className="ellipse-7" src="ellipse-70.png" />
              <img className="ellipse-6" src="ellipse-60.png" />
              <img className="ellipse-8" src="ellipse-80.png" />
              <img className="ellipse-9" src="ellipse-90.png" />
            </div>
            <div className="group-58">
              <div className="frame-302">
                <div className="frame-224">
                  <div className="frame-55">
                    <div className="frame-2232">
                      <div className="frame-303">
                        <div className="sadun-dilshan">Sadun Dilshan </div>
                        <img className="frame-239" src="frame-2390.svg" />
                      </div>
                      <div className="lorem-ipsum-dolor-sit-amet-consectetur-adipiscing-elit-sed-do-eiusmod-tempor-incididunt-ut-labore-et-dolore-magna-aliqua-ut-enim-ad-minim-veniam-quis-nostrud-exercitation-ullamco-laboris-nisi-ut-aliquip-ex-ea-commodo-consequat">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua. Ut enim ad minim veniam, quis nostrud
                        exercitation ullamco laboris nisi ut aliquip ex ea
                        commodo consequat.{" "}
                      </div>
                    </div>
                  </div>
                  <div className="frame-56">
                    <div className="frame-2232">
                      <div className="frame-303">
                        <div className="chamith-kavinda">Chamith Kavinda </div>
                        <img className="frame-2392" src="frame-2391.svg" />
                      </div>
                      <div className="lorem-ipsum-dolor-sit-amet-consectetur-adipiscing-elit-sed-do-eiusmod-tempor-incididunt-ut-labore-et-dolore-magna-aliqua-ut-enim-ad-minim-veniam-quis-nostrud-exercitation-ullamco-laboris-nisi-ut-aliquip-ex-ea-commodo-consequat">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua. Ut enim ad minim veniam, quis nostrud
                        exercitation ullamco laboris nisi ut aliquip ex ea
                        commodo consequat.{" "}
                      </div>
                    </div>
                  </div>
                  <div className="frame-57">
                    <div className="frame-2232">
                      <div className="frame-303">
                        <div className="kerry-rohan">Kerry Rohan </div>
                        <img className="frame-2393" src="frame-2392.svg" />
                      </div>
                      <div className="lorem-ipsum-dolor-sit-amet-consectetur-adipiscing-elit-sed-do-eiusmod-tempor-incididunt-ut-labore-et-dolore-magna-aliqua-ut-enim-ad-minim-veniam-quis-nostrud-exercitation-ullamco-laboris-nisi-ut-aliquip-ex-ea-commodo-consequat">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua. Ut enim ad minim veniam, quis nostrud
                        exercitation ullamco laboris nisi ut aliquip ex ea
                        commodo consequat.{" "}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="frame-2222">
                  <div className="group-52">
                    <div className="ellipse-10"></div>
                    <img className="group-522" src="group-521.svg" />
                  </div>
                  <div className="group-53">
                    <div className="ellipse-102"></div>
                    <img className="group-523" src="group-522.svg" />
                  </div>
                </div>
              </div>
              <div className="rectangle-44"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="services-section2" id="contact">
        <div className="container">
          <div className="container2">
            <div className="container3">
              <div className="heading">
                <div className="get-in">GET IN </div>
                <div className="span">
                  <div className="touch" style={{ height: "auto" }}>TOUCH </div>
                </div>
              </div>
              <div className="paragraph" style={{ top: "120px" }}>
                <div className="ready-to-unleash-your-power-have-questions-about">
                  Ready to unleash your power? Have questions about{" "}
                </div>
                <div className="our-plans-or-facility-drop-us-a-message-and-our-team">
                  our plans or facility? Drop us a message and our team{" "}
                </div>
                <div className="will-get-back-to-you-within-24-hours">
                  will get back to you within 24 hours.{" "}
                </div>
              </div>
              <div className="container4">
                <div className="container5">
                  <div className="container6">
                    <div className="container7"></div>
                    <img className="frame4" src="frame8.svg" />
                  </div>
                  <div className="container8">
                    <div className="heading2">
                      <div className="location">LOCATION </div>
                    </div>
                    <div className="paragraph2">
                      <div className="_123-iron-avenue">123 Iron Avenue </div>
                      <div className="text">
                        <br />{" "}
                      </div>
                      <div className="strength-city-sc-90210">
                        Strength City, SC 90210{" "}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="container9">
                  <div className="container6">
                    <div className="container7"></div>
                    <img className="frame5" src="frame9.svg" />
                  </div>
                  <div className="container10">
                    <div className="heading3">
                      <div className="phone">PHONE </div>
                    </div>
                    <div className="paragraph3">
                      <div className="_077-8313530">077 8313530 </div>
                    </div>
                  </div>
                </div>
                <div className="container11">
                  <div className="container6">
                    <div className="container7"></div>
                    <img className="frame6" src="frame10.svg" />
                  </div>
                  <div className="container12">
                    <div className="heading4">
                      <div className="email">EMAIL </div>
                    </div>
                    <div className="paragraph4">
                      <div className="mail">fitness@gmail.com </div>
                    </div>
                  </div>
                </div>
                <div className="container13"></div>
              </div>
            </div>
            <div className="container14">
              <div className="form">
                <div className="container15">
                  <div className="label">
                    <div className="full-name">FULL NAME </div>
                  </div>
                  <div className="container16" style={{ position: "relative" }}>
                    <div className="container18" style={{ pointerEvents: "none" }}></div>
                    <div className="container17" style={{ pointerEvents: "none" }}></div>
                    <div className="input">
                      <input type="text" placeholder="John Doe" className="john-doe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ background: "transparent", border: "none", outline: "none", position: "absolute", left: 0, top: 0, width: "100%", height: "100%", color: "#ffffff", fontFamily: "inherit", fontSize: "inherit", zIndex: 10 }} />
                    </div>
                  </div>
                </div>
                <div className="container19">
                  <div className="label">
                    <div className="email-address">EMAIL ADDRESS </div>
                  </div>
                  <div className="container16" style={{ position: "relative" }}>
                    <div className="container18" style={{ pointerEvents: "none" }}></div>
                    <div className="container17" style={{ pointerEvents: "none" }}></div>
                    <div className="input">
                      <input type="email" placeholder="john@example.com" className="john-example-com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={{ background: "transparent", border: "none", outline: "none", position: "absolute", left: 0, top: 0, width: "100%", height: "100%", color: "#ffffff", fontFamily: "inherit", fontSize: "inherit", zIndex: 10 }} />
                    </div>
                  </div>
                </div>
                <div className="container20">
                  <div className="label">
                    <div className="your-message">YOUR MESSAGE </div>
                  </div>
                  <div className="container21" style={{ position: "relative" }}>
                    <div className="container24" style={{ pointerEvents: "none" }}></div>
                    <div className="container23" style={{ pointerEvents: "none" }}></div>
                    <div className="container22">
                      <textarea placeholder="How can we help you?" className="how-can-we-help-you" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} style={{ background: "transparent", border: "none", outline: "none", position: "absolute", left: 0, top: 0, width: "100%", height: "100%", color: "#ffffff", fontFamily: "inherit", fontSize: "inherit", resize: "none", zIndex: 10 }}></textarea>
                    </div>
                  </div>
                </div>
                <div className="button" style={{ cursor: "pointer" }} onClick={handleSend}>
                  <div className="send-message">SEND<br />MESSAGE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer">
        <div className="frame-130">
          <div className="frame-127">
            <div className="content">FITENESS SPORT CENTER </div>
            <div className="mail2">fitness@gmail.com </div>
            <div className="socials">
              <img
                className="_001-facebook-logo-button"
                src="_001-facebook-logo-button0.svg"
              />
              <img className="_002-twitter" src="_002-twitter0.svg" />
              <img
                className="_004-vimeo-social-logo"
                src="_004-vimeo-social-logo0.svg"
              />
            </div>
          </div>
          <div className="frame-129">
            <div className="quick-links">Quick Links </div>
            <div className="frame-128">
              <div className="home2" style={{ cursor: "pointer" }} onClick={() => document.getElementById("home").scrollIntoView({ behavior: "smooth" })}>Home </div>
              <div className="about-us" style={{ cursor: "pointer" }} onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}>About Us </div>
              <div className="services2" style={{ cursor: "pointer" }} onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}>Services </div>
              <div className="contact2" style={{ cursor: "pointer" }} onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>Contact </div>
            </div>
          </div>
          <div className="frame-1302">
            <div className="branches">Branches </div>
            <div className="frame-128">
              <div className="galle">Galle </div>
              <div className="kurunduwaththa">Kurunduwaththa </div>
              <div className="kottawa">Kottawa </div>
              <div className="mathara">Mathara </div>
            </div>
          </div>
        </div>
        <div className="content2">
          © 2026 by Fiteness Sport Center. All rights reserved. Powered and
          secured Theekshana{" "}
        </div>
        <img className="ellipse-13" src="ellipse-130.png" />
      </div>
    </div>
  );
};
