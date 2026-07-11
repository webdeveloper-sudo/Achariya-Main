const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Read spreadsheet data
const achariyaSchoolsContent = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'achariyaschoolssheetdata.ts'), 'utf8');
const cleanAchariyaSchools = achariyaSchoolsContent
  .replace('const achariyaSchools =', 'global.achariyaSchools =')
  .replace('export default achariyaSchools;', '');
eval(cleanAchariyaSchools);
const sheetSchools = global.achariyaSchools;

const manualMapping = {
  'ABSM-VIRUGAMBAKKAM': 'ABSM - DASARATHAPURAM CHENNAI',
  'ABSM-THENGAITHITTU-PP': 'ABSM - THENGATHITTU PP, PUDUCHERRY',
  'ABSM-THENGAITHITTU': 'ABSM - THENGATHITTU, PUDUCHERRY',
  'AKL-THENGAITHITTU': 'AKLAVYA INTERNATIONAL SCHOOL - THENGATHITTU, PUDUCHERRY',
  'AKL-REDDIARPALAYAM': 'AKLAVYA RP - REDDIARPALAYAM, PUDUCHERRY',
  'SSV-VILLIANUR': 'SSV - VILLIANUR, PUDUCHERRY',
  'ASM-WESTERN-GHATS': 'ASM - WESTERN GHATS INTERNATIONAL, COIMBATORE',
  'ASM-ERODE-FEEDER': 'ASM - ERODE FEEDER CENTRE',
  'ASM-ERODE-PERUNDURAI': 'ASM - ERODE PERUNDURAI CENTRE',
  'ASM-VILLUPURAM': 'ASM - VILLUPURAM (BRANCH - 1)',
  'ASM-THAVALAKUPPAM': 'ASM - THAVALAKUPPAM, PUDUCHERRY',
  'ASM-VILLIANUR-1-8': 'ASM - VILLIANUR (CLASSES 1-8), PUDUCHERRY',
  'ASM-VILLIANUR-9-12': 'ASM - VILLIANUR (CLASSES 9-12), PUDUCHERRY'
};

function normalize(str) {
  if (!str) return '';
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function formatPhone(num) {
  if (!num) return '';
  const digits = num.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return num;
}

function cleanState(state) {
  if (!state) return '';
  const norm = state.toLowerCase().replace(/[^a-z]/g, '');
  if (norm === 'tamilnadu') return 'Tamil Nadu';
  if (norm === 'puducherry' || norm === 'pondicherry') return 'Puducherry';
  if (norm === 'villupuram' || norm === 'chennai' || norm === 'cuddalore' || norm === 'trichy' || norm === 'coimbatore' || norm === 'erode' || norm === 'karaikal') {
    return 'Tamil Nadu';
  }
  return state;
}

const standardGrades = ["Pre-Mont", "Mont 1", "Mont 2", "LKG", "UKG", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const romanToNum = { "i": 1, "ii": 2, "iii": 3, "iv": 4, "v": 5, "vi": 6, "vii": 7, "viii": 8, "ix": 9, "x": 10, "xi": 11, "xii": 12 };
const numToRoman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function mapClassesFromString(str) {
  if (!str) return [];
  const text = str.toUpperCase().trim();
  
  if (text.includes("TODDLER, PREMONT, MONT - I, MONT - II & GRADE 1-5")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I", "II", "III", "IV", "V"];
  }
  if (text.includes("PREMONT - TD TO MONT 2")) {
    return ["Pre-Mont", "Mont 1", "Mont 2"];
  }
  if (text.includes("PREMONT -MONT 2") || text.includes("PREMONT TO MONT 2")) {
    return ["Pre-Mont", "Mont 1", "Mont 2"];
  }
  if (text.includes("MONT II- GRADE V")) {
    return ["Mont 2", "I", "II", "III", "IV", "V"];
  }
  if (text.includes("PRE MONT FD, MONT 1, MONT 2")) {
    return ["Pre-Mont", "Mont 1", "Mont 2"];
  }
  if (text.includes("PRE MONT TD, PREMONT HD, MONT 1, MONT 2") || text.includes("PRE MONT TD, PREMONT HD, MONT 1, MONT 2.")) {
    return ["Pre-Mont", "Mont 1", "Mont 2"];
  }
  if (text.includes("PRE MONT TD, PREMONT HD, PREMONT FD, MONT I, MONT II GRADE I")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I"];
  }
  if (text.includes("PRE MONT TD TO GRADE 1")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I"];
  }
  if (text.includes("PRE MONT TD TO GRADE 3")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I", "II", "III"];
  }
  if (text.includes("I - V") || text.includes("I-V")) {
    return ["I", "II", "III", "IV", "V"];
  }
  if (text.includes("PRE MONT TD TO GRADE 8")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  }
  if (text.includes("PRE MONT TD TO GRADE 12") || text.includes("PRE MONT TD TO XII")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  }
  if (text.includes("PREMONT TO XII") || text.includes("PREMONT TO GRADE XII") || text.includes("K12")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  }
  if (text.includes("PREMONT TO GRADE V")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I", "II", "III", "IV", "V"];
  }
  if (text.includes("MONT I TO GRADE VIII")) {
    return ["Mont 1", "Mont 2", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  }
  if (text.includes("GRADE 1 TO GRADE 12") || text.includes("GRADE 1 TO 12")) {
    return ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  }
  if (text.includes("GRADE I TO VIII")) {
    return ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  }
  if (text.includes("GRADE XI AND XII")) {
    return ["XI", "XII"];
  }
  if (text.includes("GRADE I - XII")) {
    return ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  }
  if (text.includes("PREMONT HD/FD, MONT 1, MONT 2, GRADE1")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I"];
  }
  if (text.includes("PRE MONT TD - GRADE-8") || text.includes("PRE MONT TO GRADE 8")) {
    return ["Pre-Mont", "Mont 1", "Mont 2", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  }
  
  const classes = [];
  if (text.includes("PREMONT") || text.includes("PRE MONT") || text.includes("TODDLER")) {
    classes.push("Pre-Mont");
  }
  if (text.includes("MONT 1") || text.includes("MONT I")) {
    classes.push("Mont 1");
  }
  if (text.includes("MONT 2") || text.includes("MONT II")) {
    if (!classes.includes("Mont 1")) classes.push("Mont 1");
    classes.push("Mont 2");
  }
  if (text.includes("LKG")) classes.push("LKG");
  if (text.includes("UKG")) classes.push("UKG");

  const rangeMatch = text.match(/(?:GRADE|GRADE\s*\()?([0-9IXV]+)\s*(?:TO|-)\s*([0-9IXV]+)\b/);
  if (rangeMatch) {
    const startVal = rangeMatch[1].trim();
    const endVal = rangeMatch[2].trim();
    const startNum = parseInt(startVal, 10) || romanToNum[startVal.toLowerCase()];
    const endNum = parseInt(endVal, 10) || romanToNum[endVal.toLowerCase()];
    if (startNum && endNum && startNum <= endNum) {
      for (let i = startNum; i <= endNum; i++) {
        const rom = numToRoman[i];
        if (rom && !classes.includes(rom)) classes.push(rom);
      }
    }
  }

  return standardGrades.filter(g => classes.includes(g));
}

function mapStagesFromClasses(classes) {
  const stages = [];
  if (classes.includes("Pre-Mont")) {
    stages.push("PRE-MONTESSORI");
  }
  if (classes.includes("Mont 1") || classes.includes("Mont 2")) {
    stages.push("MONTESSORI");
  }
  if (classes.includes("LKG") || classes.includes("UKG")) {
    if (!stages.includes("MONTESSORI")) {
      stages.push("MONTESSORI");
    }
  }
  const hasPrimary = classes.some(c => ["I", "II", "III", "IV", "V"].includes(c));
  const hasUpperPrimary = classes.some(c => ["VI", "VII", "VIII"].includes(c));
  const hasSecondary = classes.some(c => ["IX", "X"].includes(c));
  const hasHigherSecondary = classes.some(c => ["XI", "XII"].includes(c));

  if (hasPrimary) stages.push("PRIMARY");
  if (hasUpperPrimary) stages.push("UPPER PRIMARY");
  if (hasSecondary) stages.push("SECONDARY");
  if (hasHigherSecondary) stages.push("HIGHER SECONDARY");

  return stages;
}

function mergeSchoolData(school, sheet) {
  const updatePayload = {};
  
  if (sheet.board) updatePayload.board = sheet.board;
  if (sheet.affiliationNo) updatePayload.affiliationNumber = sheet.affiliationNo;
  if (sheet.establishedYear) updatePayload.establishedYear = String(sheet.establishedYear);
  if (sheet.campusType) updatePayload.campusType = sheet.campusType;
  if (sheet.city) updatePayload.city = sheet.city;
  if (sheet.district) updatePayload.district = sheet.district;
  
  const normState = cleanState(sheet.state);
  if (normState) updatePayload.state = normState;
  
  // Address
  const newAddress = { ...school.address };
  if (sheet.address) {
    newAddress.line1 = sheet.address;
    newAddress.line2 = '';
  }
  if (sheet.pincode) {
    newAddress.pincode = sheet.pincode;
  }
  updatePayload.address = newAddress;
  
  // Contacts
  const newContacts = { ...school.contacts };
  const formattedOffice = formatPhone(sheet.officeNumber);
  if (formattedOffice) {
    newContacts.officeNumber = formattedOffice;
    newContacts.whatsappNumber = formattedOffice;
  }
  const formattedAdmissions = formatPhone(sheet.admissionsCellNumber);
  if (formattedAdmissions) {
    newContacts.admissionNumber = formattedAdmissions;
  }
  updatePayload.contacts = newContacts;
  
  // Emails
  const newEmails = { ...school.emails };
  if (sheet.officeEmail) {
    newEmails.general = sheet.officeEmail;
    newEmails.admissions = sheet.officeEmail;
  }
  if (sheet.principalEmail) {
    newEmails.principal = sheet.principalEmail;
  }
  updatePayload.emails = newEmails;
  
  // Principal
  const newPrincipal = { ...school.principal };
  if (sheet.principalName) newPrincipal.name = sheet.principalName;
  const formattedPrincipalNum = formatPhone(sheet.principalNumber);
  if (formattedPrincipalNum) newPrincipal.mobile = formattedPrincipalNum;
  if (sheet.principalEmail) newPrincipal.email = sheet.principalEmail;
  updatePayload.principal = newPrincipal;
  
  // Website
  let sheetWebsite = sheet.websiteLink;
  if (sheetWebsite) {
    if (!sheetWebsite.startsWith('http://') && !sheetWebsite.startsWith('https://')) {
      sheetWebsite = 'https://' + sheetWebsite;
    }
    updatePayload.website = sheetWebsite;
  }
  
  // Social Media
  const newSocial = { ...(school.socialMedia || {}) };
  if (sheet.instagramLink) newSocial.instagram = sheet.instagramLink;
  if (sheet.facebookLink) newSocial.facebook = sheet.facebookLink;
  if (sheet.youtubeLink) newSocial.youtube = sheet.youtubeLink;
  if (sheet.linkedinLink) newSocial.linkedin = sheet.linkedinLink;
  if (sheet.twitterLink) newSocial.twitter = sheet.twitterLink;
  updatePayload.socialMedia = newSocial;
  
  // Mandatory disclosure document
  if (sheet.mandatoryDisclosureLink) {
    updatePayload.mandatoryDisclosureDocumentDriveLink = sheet.mandatoryDisclosureLink;
  }

  // Stages & Classes offered updates
  if (sheet.classesOffered) {
    const parsedClasses = mapClassesFromString(sheet.classesOffered);
    if (parsedClasses && parsedClasses.length > 0) {
      updatePayload.classesOffered = parsedClasses;
      updatePayload.stagesOfSchooling = mapStagesFromClasses(parsedClasses);
      updatePayload.uptoGrade = parsedClasses[parsedClasses.length - 1];
    }
  }

  return updatePayload;
}


async function main() {
  try {
    const dbSchools = await prisma.school.findMany();
    console.log(`Loaded ${dbSchools.length} schools from DB.`);

    const matchedSheetIndices = new Set();
    let updateCount = 0;

    for (const school of dbSchools) {
      const code = school.schoolCode;
      let matchedSheet = null;

      if (manualMapping[code]) {
        const targetName = manualMapping[code];
        matchedSheet = sheetSchools.find((s, idx) => {
          if (s.schoolName === targetName) {
            matchedSheetIndices.add(idx);
            return true;
          }
          return false;
        });
      }

      if (!matchedSheet) {
        const codeClean = normalize(code);
        matchedSheet = sheetSchools.find((s, idx) => {
          if (matchedSheetIndices.has(idx)) return false;
          const sNameClean = normalize(s.schoolName);
          if (sNameClean.includes(codeClean) || codeClean.includes(sNameClean)) {
            matchedSheetIndices.add(idx);
            return true;
          }
          return false;
        });
      }

      if (!matchedSheet) {
        const shortClean = normalize(school.shortName);
        matchedSheet = sheetSchools.find((s, idx) => {
          if (matchedSheetIndices.has(idx)) return false;
          const sNameClean = normalize(s.schoolName);
          if (sNameClean.includes(shortClean) || shortClean.includes(sNameClean)) {
            matchedSheetIndices.add(idx);
            return true;
          }
          return false;
        });
      }

      if (matchedSheet) {
        const updatePayload = mergeSchoolData(school, matchedSheet);
        console.log(`Updating school ID ${school.id} (${school.schoolCode} - ${school.shortName}) matched with: ${matchedSheet.schoolName}`);
        
        await prisma.school.update({
          where: { id: school.id },
          data: updatePayload
        });
        updateCount++;
      } else {
        console.log(`No match in sheet for school: ${school.schoolCode} (${school.shortName}) - Leaving untouched.`);
      }
    }

    console.log(`Successfully updated ${updateCount} schools in database.`);

    // Synchronize updates back to local file
    console.log("Synchronizing database schools list back to src/data/allSchoolsData.ts...");
    const updatedSchools = await prisma.school.findMany({
      orderBy: { id: "asc" },
    });
    const filePath = path.join(__dirname, '..', "src", "data", "allSchoolsData.ts");
    const content = `export const allSchoolsData = ${JSON.stringify(updatedSchools, null, 2)};\n`;
    fs.writeFileSync(filePath, content, "utf8");
    console.log("Local allSchoolsData.ts sync completed.");

  } catch (error) {
    console.error("Migration failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
