const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

/* ===== NEWS DATABASE ===== */
const newsData = {
  general: [
    {
      title: "Global Peace Talks Begin",
      description: "World leaders gathered today to begin a new round of global peace talks.\nThe discussions aim to reduce international tensions and promote cooperation between countries.\nDiplomats emphasized the importance of dialogue over conflict.\nSeveral agreements on humanitarian aid are expected to be signed.\nExperts say the outcome of these talks could shape global stability for years.",
      extraInfo: "The talks are expected to last for several weeks.\nInternational media is covering every development.\nAnalysts say compromises will be needed to reach agreements.\nThe UN has offered to mediate discussions.\nCitizens are hopeful for positive outcomes.",
      image: "https://picsum.photos/400/200?1"
    },
    {
      title: "Education Reform Announced",
      description: "The government announced a major reform of the national education system.\nThe new plan focuses on digital learning and practical skills.\nTeachers will receive additional training to adapt to modern methods.\nStudents are expected to benefit from more interactive lessons.\nOfficials say the reform will prepare youth for future careers.",
      extraInfo: "Curriculum changes will begin next school year.\nNew digital classrooms are being built.\nBudget allocations have increased for teacher training.\nPilot programs have already shown positive results.\nEducation experts welcome these reforms.",
      image: "https://picsum.photos/400/200?2"
    },
    {
      title: "Public Transport Expanded",
      description: "City officials revealed plans to expand public transportation routes.\nNew metro lines and electric buses will be introduced.\nThe project aims to reduce traffic congestion and pollution.\nResidents welcomed the initiative as a step toward sustainability.\nConstruction is expected to begin later this year.",
      extraInfo: "The city promises minimal disruption during the process.\nCommunity input sessions are being scheduled.\nTransport experts are advising on route planning.\nEnvironmental groups support the initiative.\nNew buses will be electric and low-emission.",
      image: "https://picsum.photos/400/200?3"
    },
    {
      title: "Climate Action Grows",
      description: "Environmental awareness is increasing among young people.\nMore communities are adopting eco-friendly habits.\nRecycling programs and clean energy projects are expanding.\nActivists continue to push for stronger climate policies.\nScientists warn that action must be taken urgently.",
      extraInfo: "Public support for green initiatives is at an all-time high.\nSchools are introducing climate courses.\nLocal governments are incentivizing renewable energy.\nCorporations are pledging carbon reduction targets.\nNGOs are raising awareness worldwide.",
      image: "https://picsum.photos/400/200?4"
    },
    {
      title: "Youth Innovation Summit",
      description: "A youth innovation summit was held in the capital city.\nYoung entrepreneurs presented creative startup ideas.\nTechnology and sustainability were key themes of the event.\nInvestors showed interest in several projects.\nOrganizers aim to support youth-led innovation.",
      extraInfo: "The summit inspired many students to pursue entrepreneurship.\nWorkshops and mentoring sessions were conducted.\nPrizes were awarded for best innovative ideas.\nNetworking opportunities helped create collaborations.\nSome startups received seed funding.",
      image: "https://picsum.photos/400/200?5"
    }
  ],

  technology: [
    {
      title: "AI Takes Over Daily Tasks",
      description: "Artificial intelligence is becoming part of everyday life.\nSmart assistants now help with scheduling and communication.\nBusinesses use AI to improve efficiency and decision-making.\nExperts warn about ethical challenges and job displacement.\nDevelopers stress the importance of responsible AI use.",
      extraInfo: "AI adoption in companies has increased by 40% this year.\nMany universities are offering AI courses to students.\nSome countries are creating AI regulations.\nTech companies are investing heavily in AI research.\nThe technology continues to evolve rapidly.",
      image: "https://picsum.photos/400/200?6"
    },
    {
      title: "New Smartphone Launch",
      description: "A new flagship smartphone was launched this week.\nThe device features a powerful processor and advanced camera.\nConsumers praised its innovative design and speed.\nSales exceeded expectations within the first day.\nThe company plans global distribution soon.",
      extraInfo: "Analysts predict strong competition in the tech market.\nExperts believe this sets a new standard.\nPre-orders are already high.\nReviewers highlight battery life and display quality.\nAccessories and software updates are included.",
      image: "https://picsum.photos/400/200?7"
    },
    {
      title: "Private Rocket Launch Successful",
      description: "A private aerospace company successfully launched a rocket.\nThe mission placed satellites into low Earth orbit.\nEngineers confirmed all systems performed as expected.\nThe launch marks a milestone for private space travel.\nExperts say this could lower costs for future missions.",
      extraInfo: "More launches are planned in the coming months.\nThe company is aiming for reusable rockets.\nInternational collaboration is ongoing.\nScientists are monitoring satellite deployment.\nThe project inspires innovation in space technology.",
      image: "https://picsum.photos/400/200?8"
    },
    {
      title: "Cybersecurity Threats Increase",
      description: "Cybersecurity experts report an increase in online attacks.\nHackers are targeting both individuals and businesses.\nPhishing and ransomware remain major concerns.\nAuthorities advise users to strengthen passwords.\nCompanies are investing more in digital security.",
      extraInfo: "Awareness campaigns aim to educate the public.\nNew security protocols are being implemented.\nExperts recommend multi-factor authentication.\nTech conferences highlight best practices.\nCyber insurance is becoming more common.",
      image: "https://picsum.photos/400/200?9"
    },
    {
      title: "Quantum Computing Breakthrough",
      description: "Scientists achieved a major breakthrough in quantum computing.\nThe new system can process complex calculations faster.\nResearchers believe it will revolutionize science and medicine.\nChallenges remain in making the technology practical.\nFunding for quantum research continues to grow.",
      extraInfo: "The discovery marks a historic achievement.\nCollaboration among universities is increasing.\nSoftware and hardware development is progressing.\nApplications in cryptography are being explored.\nIndustry partnerships are forming to commercialize tech.",
      image: "https://picsum.photos/400/200?10"
    }
  ],

  sports: [
    {
      title: "World Cup Match Stuns Fans",
      description: "Fans around the world watched a dramatic World Cup match.\nThe game ended with a surprising last-minute goal.\nPlayers showed incredible skill and determination.\nCoaches praised teamwork and discipline.\nSocial media exploded with reactions from fans.",
      extraInfo: "The match will be remembered as historic.\nThe winning team celebrated on the field.\nTV ratings reached record highs.\nFans in multiple countries celebrated the victory.\nPlayers gave interviews praising teamwork.",
      image: "https://picsum.photos/400/200?11"
    },
    {
      title: "Olympic Records Broken",
      description: "Several Olympic records were broken this season.\nAthletes pushed physical limits to new heights.\nFans celebrated outstanding performances.\nCoaches highlighted years of hard training.\nThe achievements inspired young athletes worldwide.",
      extraInfo: "Sports history was rewritten once again.\nMedal ceremonies were held in each sport.\nInternational media covered the events extensively.\nAnalysts discussed new training methods.\nAthletes are preparing for next season.",
      image: "https://picsum.photos/400/200?12"
    },
    {
      title: "NBA Playoffs Intensify",
      description: "The NBA playoffs are becoming increasingly competitive.\nTeams are battling fiercely for the championship.\nStar players delivered unforgettable performances.\nFans filled arenas with excitement.\nAnalysts predict a thrilling finale.",
      extraInfo: "Each game keeps audiences on edge.\nCoaches adjust strategies continuously.\nPlayer stats are closely monitored.\nSocial media buzz increases with each game.\nTeams are motivated by legacy and fans.",
      image: "https://picsum.photos/400/200?13"
    },
    {
      title: "Tennis Legend Retires",
      description: "A legendary tennis player announced retirement.\nThe athlete enjoyed a career spanning two decades.\nFans expressed gratitude for unforgettable moments.\nThe player plans to focus on coaching.\nSports experts praised the legacy left behind.",
      extraInfo: "The farewell was emotional and inspiring.\nPress conferences were held worldwide.\nTraining academies will continue their programs.\nMentoring programs for young athletes are planned.\nSpecial awards were presented in honor.",
      image: "https://picsum.photos/400/200?14"
    },
    {
      title: "Marathon Champion Crowned",
      description: "A new marathon champion was crowned today.\nThe race was decided in the final meters.\nRunners faced challenging weather conditions.\nThe winner dedicated the victory to supporters.\nSpectators cheered along the entire route.",
      extraInfo: "The event promoted fitness and perseverance.\nPrize money was awarded to top finishers.\nLocal authorities ensured safety along the route.\nMedia coverage highlighted inspirational stories.\nOrganizers plan to expand the race next year.",
      image: "https://picsum.photos/400/200?15"
    }
  ],

  entertainment: [
    {
      title: "New Blockbuster Breaks Records",
      description: "A highly anticipated movie broke box office records worldwide.\nThe film features stunning visual effects and compelling storytelling.\nCritics praised the performances and direction.\nFans lined up for hours to get tickets.\nThe movie is expected to dominate awards season.",
      extraInfo: "The production budget exceeded $200 million.\nFilming took place across five continents.\nThe soundtrack features top international artists.\nSequels are already in development.\nMerchandise sales have skyrocketed.",
      image: "https://picsum.photos/400/200?16"
    },
    {
      title: "Music Festival Draws Huge Crowds",
      description: "The annual music festival attracted record attendance this year.\nHeadliners included world-famous artists and rising stars.\nFans enjoyed diverse genres from rock to electronic music.\nThe event promoted sustainability and local culture.\nOrganizers announced plans to expand next year.",
      extraInfo: "Over 100,000 people attended across three days.\nLocal businesses reported significant economic boost.\nZero-waste initiatives reduced environmental impact.\nVirtual streaming reached millions globally.\nTickets sold out within hours.",
      image: "https://picsum.photos/400/200?17"
    },
    {
      title: "Gaming Tournament Sets Prize Pool Record",
      description: "A major esports tournament announced the largest prize pool in history.\nProfessional teams from around the world competed.\nThe event was livestreamed to millions of viewers.\nSponsors included leading technology companies.\nGaming continues to grow as a mainstream sport.",
      extraInfo: "Total prize money reached $50 million.\nThe tournament featured five popular games.\nArenas sold out months in advance.\nYouth engagement programs were launched.\nBroadcasters secured global streaming rights.",
      image: "https://picsum.photos/400/200?18"
    },
    {
      title: "Streaming Platform Launches Original Series",
      description: "A popular streaming service unveiled its most ambitious series yet.\nThe show features an all-star cast and cutting-edge production.\nEarly reviews praise the innovative storytelling.\nViewers binged the entire season in record time.\nSocial media buzz indicates strong audience engagement.",
      extraInfo: "The series required three years of development.\nFilming locations spanned 15 countries.\nSpecial effects teams won industry awards.\nRenewal for second season already confirmed.\nMerchandising deals are being negotiated.",
      image: "https://picsum.photos/400/200?19"
    },
    {
      title: "Virtual Reality Gaming Revolution",
      description: "New VR technology promises to transform entertainment.\nPlayers can experience immersive gaming like never before.\nThe hardware features advanced haptic feedback.\nDevelopers are creating exclusive content.\nExperts predict VR will become mainstream within years.",
      extraInfo: "Pre-orders exceeded company expectations.\nCompatibility includes major gaming platforms.\nEducational applications are being explored.\nHealth and safety features prioritize user wellness.\nPrice points make technology accessible to wider audience.",
      image: "https://picsum.photos/400/200?20"
    }
  ]
};

/* ===== API ROUTE ===== */
app.get("/news", (req, res) => {
  const category = req.query.category || "general";
  if (!newsData[category]) {
    return res.status(404).json({ message: "Category not found" });
  }
  
  console.log(`📡 Sending ${category} news (${newsData[category].length} articles)`);
  res.json(newsData[category]);
});

/* ===== SERVE FRONTEND ===== */
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📰 Categories: ${Object.keys(newsData).join(', ')}`);
  console.log(`📊 Total articles: ${Object.values(newsData).flat().length}`);
});

