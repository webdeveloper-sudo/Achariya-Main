"use client";

import React from "react";
import Image from "next/image";
import Heading from "../ui/Heading";

import Logo_Accenture from "@/assets/images/company-logos/Accenture.png";
import Logo_ACIES from "@/assets/images/company-logos/ACIES.png";
import Logo_amazon from "@/assets/images/company-logos/amazon.png";
import Logo_AMI from "@/assets/images/company-logos/AMI.png";
import Logo_Appaswamy_associates from "@/assets/images/company-logos/Appaswamy-associates.png";
import Logo_AVASOFT from "@/assets/images/company-logos/AVASOFT.png";
import Logo_Bhel from "@/assets/images/company-logos/Bhel.png";
import Logo_Capgemini from "@/assets/images/company-logos/Capgemini.png";
import Logo_cognizant from "@/assets/images/company-logos/cognizant.png";
import Logo_cooapps from "@/assets/images/company-logos/cooapps.png";
import Logo_DELL from "@/assets/images/company-logos/DELL.png";
import Logo_DLF from "@/assets/images/company-logos/DLF.png";
import Logo_EMD from "@/assets/images/company-logos/EMD.png";
import Logo_Fastenex from "@/assets/images/company-logos/Fastenex.png";
import Logo_GESTAMPS_1 from "@/assets/images/company-logos/GESTAMPS-1.png";
import Logo_Havells from "@/assets/images/company-logos/Havells.png";
import Logo_HCCB from "@/assets/images/company-logos/HCCB.png";
import Logo_HCL from "@/assets/images/company-logos/HCL.png";
import Logo_Hexaware from "@/assets/images/company-logos/Hexaware.png";
import Logo_IBM from "@/assets/images/company-logos/IBM.png";
import Logo_Infosys from "@/assets/images/company-logos/Infosys.png";
import Logo_integra from "@/assets/images/company-logos/integra.png";
import Logo_Jaypee from "@/assets/images/company-logos/Jaypee.png";
import Logo_JBM from "@/assets/images/company-logos/JBM.png";
import Logo_jenomaran from "@/assets/images/company-logos/jenomaran.png";
import Logo_kumaran_systems from "@/assets/images/company-logos/kumaran-systems.png";
import Logo_Learny from "@/assets/images/company-logos/Learny.png";
import Logo_Lenovo from "@/assets/images/company-logos/Lenovo.png";
import Logo_Leo_Royal_Logo from "@/assets/images/company-logos/Leo_Royal_Logo.png";
import Logo_LI_CREATIVE from "@/assets/images/company-logos/LI-CREATIVE.png";
import Logo_LT from "@/assets/images/company-logos/LT.png";
import Logo_Microsoft from "@/assets/images/company-logos/Microsoft.png";
import Logo_mitsogo from "@/assets/images/company-logos/mitsogo.png";
import Logo_Mitsuba from "@/assets/images/company-logos/Mitsuba.png";
import Logo_movate from "@/assets/images/company-logos/movate.png";
import Logo_mphasis from "@/assets/images/company-logos/mphasis.png";
import Logo_neeyamo from "@/assets/images/company-logos/neeyamo.png";
import Logo_Omega_health_care from "@/assets/images/company-logos/Omega-health-care.png";
import Logo_Orange from "@/assets/images/company-logos/Orange.png";
import Logo_palle_technologies from "@/assets/images/company-logos/palle-technologies.png";
import Logo_Prime_estimators from "@/assets/images/company-logos/Prime-estimators.png";
import Logo_prometheon from "@/assets/images/company-logos/prometheon.png";
import Logo_Pyung_hwa from "@/assets/images/company-logos/Pyung-hwa.png";
import Logo_qspider from "@/assets/images/company-logos/qspider.png";
import Logo_renault_nissan from "@/assets/images/company-logos/renault-nissan.png";
import Logo_sakthi_auto_component from "@/assets/images/company-logos/sakthi-auto-component.png";
import Logo_shiash from "@/assets/images/company-logos/shiash.png";
import Logo_sight_spectrum from "@/assets/images/company-logos/sight-spectrum.png";
import Logo_SIVA_WIND_TURBINES_INDIA from "@/assets/images/company-logos/SIVA-WIND-TURBINES-INDIA.png";
import Logo_SMC from "@/assets/images/company-logos/SMC.png";
import Logo_sodecia from "@/assets/images/company-logos/sodecia.png";
import Logo_SPI_GLOBAL from "@/assets/images/company-logos/SPI-GLOBAL.png";
import Logo_sri_sai_power from "@/assets/images/company-logos/sri-sai-power.png";
import Logo_sriram_finance from "@/assets/images/company-logos/sriram-finance.png";
import Logo_Supreme from "@/assets/images/company-logos/Supreme.png";
import Logo_sutherland from "@/assets/images/company-logos/sutherland.png";
import Logo_SYSBIS from "@/assets/images/company-logos/SYSBIS.png";
import Logo_TCS from "@/assets/images/company-logos/TCS.png";
import Logo_ushafire from "@/assets/images/company-logos/ushafire.png";
import Logo_WABCO from "@/assets/images/company-logos/WABCO.png";
import Logo_wipro from "@/assets/images/company-logos/wipro.png";
import Logo_zcts from "@/assets/images/company-logos/zcts.png";
import Logo_zynofus from "@/assets/images/company-logos/zynofus.png";

const partners = [
  { name: "Accenture", logo: Logo_Accenture },
  { name: "ACIES", logo: Logo_ACIES },
  { name: "amazon", logo: Logo_amazon },
  { name: "AMI", logo: Logo_AMI },
  { name: "Appaswamy associates", logo: Logo_Appaswamy_associates },
  { name: "AVASOFT", logo: Logo_AVASOFT },
  { name: "Bhel", logo: Logo_Bhel },
  { name: "Capgemini", logo: Logo_Capgemini },
  { name: "cognizant", logo: Logo_cognizant },
  { name: "cooapps", logo: Logo_cooapps },
  { name: "DELL", logo: Logo_DELL },
  { name: "DLF", logo: Logo_DLF },
  { name: "EMD", logo: Logo_EMD },
  { name: "Fastenex", logo: Logo_Fastenex },
  { name: "GESTAMPS 1", logo: Logo_GESTAMPS_1 },
  { name: "Havells", logo: Logo_Havells },
  { name: "HCCB", logo: Logo_HCCB },
  { name: "HCL", logo: Logo_HCL },
  { name: "Hexaware", logo: Logo_Hexaware },
  { name: "IBM", logo: Logo_IBM },
  { name: "Infosys", logo: Logo_Infosys },
  { name: "integra", logo: Logo_integra },
  { name: "Jaypee", logo: Logo_Jaypee },
  { name: "JBM", logo: Logo_JBM },
  { name: "jenomaran", logo: Logo_jenomaran },
  { name: "kumaran systems", logo: Logo_kumaran_systems },
  { name: "Learny", logo: Logo_Learny },
  { name: "Lenovo", logo: Logo_Lenovo },
  { name: "Leo Royal Logo", logo: Logo_Leo_Royal_Logo },
  { name: "LI CREATIVE", logo: Logo_LI_CREATIVE },
  { name: "LT", logo: Logo_LT },
  { name: "Microsoft", logo: Logo_Microsoft },
  { name: "mitsogo", logo: Logo_mitsogo },
  { name: "Mitsuba", logo: Logo_Mitsuba },
  { name: "movate", logo: Logo_movate },
  { name: "mphasis", logo: Logo_mphasis },
  { name: "neeyamo", logo: Logo_neeyamo },
  { name: "Omega health care", logo: Logo_Omega_health_care },
  { name: "Orange", logo: Logo_Orange },
  { name: "palle technologies", logo: Logo_palle_technologies },
  { name: "Prime estimators", logo: Logo_Prime_estimators },
  { name: "prometheon", logo: Logo_prometheon },
  { name: "Pyung hwa", logo: Logo_Pyung_hwa },
  { name: "qspider", logo: Logo_qspider },
  { name: "renault nissan", logo: Logo_renault_nissan },
  { name: "sakthi auto component", logo: Logo_sakthi_auto_component },
  { name: "shiash", logo: Logo_shiash },
  { name: "sight spectrum", logo: Logo_sight_spectrum },
  { name: "SIVA WIND TURBINES INDIA", logo: Logo_SIVA_WIND_TURBINES_INDIA },
  { name: "SMC", logo: Logo_SMC },
  { name: "sodecia", logo: Logo_sodecia },
  { name: "SPI GLOBAL", logo: Logo_SPI_GLOBAL },
  { name: "sri sai power", logo: Logo_sri_sai_power },
  { name: "sriram finance", logo: Logo_sriram_finance },
  { name: "Supreme", logo: Logo_Supreme },
  { name: "sutherland", logo: Logo_sutherland },
  { name: "SYSBIS", logo: Logo_SYSBIS },
  { name: "TCS", logo: Logo_TCS },
  { name: "ushafire", logo: Logo_ushafire },
  { name: "WABCO", logo: Logo_WABCO },
  { name: "wipro", logo: Logo_wipro },
  { name: "zcts", logo: Logo_zcts },
  { name: "zynofus", logo: Logo_zynofus },
];

export default function OurPartners() {
  return (
    <section id="our-partners" className="py-16 md:py-24 container mx-auto px-6 bg-transparent scroll-mt-20">
      <Heading
        smallTag="Global Collaborations"
        title="Our Placement Partners"
        subtitle="ACHARIYA is proud to be associated with leading global organizations, unlocking world-class career pathways for our graduates."
        align="center"

      />
      
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 md:gap-6 mt-10">
        {partners.map((partner, index) => (
          <div
            key={index}
            className="bg-white dark:bg-brand-dark/90 border border-brand-dark/5 dark:border-brand-dark/50 rounded-xl p-3 flex items-center justify-center h-20 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-lg hover:border-brand-red/30 dark:hover:border-brand-red/30 transition-all duration-300 group hover:-translate-y-0.5"
            title={partner.name}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={partner.logo}
                alt={partner.name}
                className="max-h-28 w-auto max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
