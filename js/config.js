import { loadRespecWithConfiguration } from "https://tools.geostandaarden.nl/respec/config/geonovum-config.mjs";

let respecConfig = {
  // title is verplicht! Neem hieronder de titel van het document op
  title: "Dashboard Geonovum informatiemodellen",
  //-- specStatus is verplicht! (activeer 1 van de volgende) ------------------------
  // specStatus: "wv",              // Werkversie
  // specStatus: "cv",              // Consultatieversie
  // specStatus: "vv",              // Versie ter vaststelling
  // specStatus: "def",             // Vastgestelde versie
  specStatus: "ld",                 // Levend Document
  //-- specType is verplicht --------------------------------------------------------
  specType: "AL",                   // Algemeen document

  //-- pubDomain is verplicht! (komt in de URL) -------------------------------------
  //-- zie: https://geonovum.github.io/handleiding-tooling/ReSpec/#pubdomain
  pubDomain: "geonovum",
  
  //-- license: voor de geldende gebruiksvoorwaarden. Default is cc-by.
  // license: "cc-by-nd",           // bronvermelding, geen afgeleide werken (default)
  // license: "cc0",                // Public Domain Dedication
  license: "cc-by",                 // Attribution, met bronvermelding
  
  //-- shortName is verplicht! (komt in de URL: kies logische afkorting)--------------
  shortName: "dashboard-geonovum",  // veelal gelijk aan reponaam
  
  // Vul de github URL in als je het 'Doe mee'-blokje wilt.
  // neem hier de URL van de github repository op waar het respec document in staat
  // github: "https://github.com/Geonovum/geonovum-dashboard",
  // edDraftURI = De URI van de werkversion. Deze wordt automatisch afgeleid
  // van de github URI; maar kan hier overschreven worden. 
	edDraftURI: "https://geonovum.github.io/geonovum-dashboard",

  //-- publishDate is verplicht -------------------------------------------------------
  //-- NB: in de werkversie uitzetten, want dan pakt Respec de pushdate ---------------
  // publishDate: "2025-03-28",
  
  //-- Voor dit blok geldt: alleen als er eerdere versies zijn en altijd beiden aan/uit! 
  // previousPublishDate: "2014-05-01",
  // previousMaturity: "CV",
  
  // eventueel is het mogelijk een versienummer mee te geven, maar bij Geonovum werken we gewoonlijk alleen met datum als onderdeel van de permanente URI.
  // publishVersion: "0.0.2",
  // previousVersion: "0.0.1",
  
  //-- de namen van de Editor(s) / Redacteur(en)---------------------------------------
  //-- vul in: per Editor: name:, company:, companyURL: -------------------------------
  editors:
    [
      {
        name: "Team Architectuur",
        company: "Geonovum",
        companyURL: "https://www.geonovum.nl",
      }
    ],
  //-- de namen van de auteur(s) ------------------------------------------------------
  //-- vul in: per auteur: name:, company:, companyURL: -------------------------------
  authors:
    [
      {
        name: "Team Architectuur",
        company: "Geonovum",
        companyURL: "https://www.geonovum.nl",
      }
    ],
  
  // Lokale lijst voor bibliografie
  // - Kijk eerst naar de beschikbare www.specref.org .
  // - Kijk daarna in de organisatie-config.
  // - Voeg dan pas hieronder toe.
  localBiblio: 
  {
    MIM12: {
      id: "MIM12",
      title: "MIM - Metamodel Informatie Modellering (Versie 1.2)",
      href: "https://docs.geostandaarden.nl/mim/def-st-mim-20240613/",
      status: "Definitief",
      publisher: "Geonovum",
      date: "2024-06-13"
    }
  }
};

// 'callback' geonovum-config.mjs
loadRespecWithConfiguration(respecConfig);