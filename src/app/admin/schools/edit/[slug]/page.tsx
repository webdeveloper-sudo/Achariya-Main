"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  Loader2,
  Upload,
  Plus,
  Trash2,
  User,
  Image as ImageIcon,
  HelpCircle,
  MessageSquare,
  Award,
  Globe,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  AlertTriangle,
  FileText
} from "lucide-react";

interface Address {
  line1: string;
  line2?: string;
  landmark?: string;
  pincode: string;
}

interface GpsLocation {
  latitude?: string | number;
  longitude?: string | number;
  googleMapsUrl?: string;
}

interface Contacts {
  officeNumber: string;
  admissionNumber: string;
  whatsappNumber?: string;
  emergencyNumber?: string;
}

interface Emails {
  general: string;
  admissions: string;
  principal?: string;
}

interface Principal {
  name: string;
  mobile: string;
  email: string;
  image: string;
  qualification?: string;
  message?: string;
}

interface SocialMedia {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  linkedin?: string;
  twitter?: string;
}

interface Achiever {
  name: string;
  accolade: string;
  venue: string;
  image: string;
  text?: string;
}

interface Testimonial {
  name: string;
  role: string;
  text: string;
  image?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface School {
  id: number;
  schoolCode: string;
  schoolName: string;
  shortName: string;
  board: string;
  boardAffiliation?: string;
  affiliationNumber?: string;
  establishedYear?: string | number;
  type: string;
  campusType?: string;
  city: string;
  district: string;
  state: string;
  address: Address;
  gpsLocation?: GpsLocation;
  contacts: Contacts;
  emails: Emails;
  principal: Principal;
  website: string;
  socialMedia?: SocialMedia;
  carouselImages: string[];
  studentImages: string[];
  infraImages: string[];
  stagesOfSchooling: string[];
  classesOffered: string[];
  uptoGrade?: string;
  mandatoryDisclosureDocumentDriveLink?: string;
  successStories?: Achiever[];
  parentTrust?: Testimonial[];
  faqs?: FaqItem[];
}

const BOARDS = ["CBSE", "State Board", "ICSE", "Montessori", "Other"];
const TYPES = ["FEEDER_CENTER", "PRIMARY_SCHOOL", "HIGH_SCHOOL", "HIGHER_SECONDARY"];
const CAMPUS_TYPES = ["Urban", "Rural", "Suburban"];

export default function EditSchoolPage() {
  const params = useParams();
  const router = useRouter();
  const schoolSlug = params.slug as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // Core Fields
  const [schoolCode, setSchoolCode] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [shortName, setShortName] = useState("");
  const [board, setBoard] = useState("CBSE");
  const [boardAffiliation, setBoardAffiliation] = useState("");
  const [affiliationNumber, setAffiliationNumber] = useState("");
  const [establishedYear, setEstablishedYear] = useState("");
  const [type, setType] = useState("FEEDER_CENTER");
  const [campusType, setCampusType] = useState("Urban");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("Tamil Nadu");
  const [website, setWebsite] = useState("");
  const [uptoGrade, setUptoGrade] = useState("");
  const [mandatoryDisclosureDriveLink, setMandatoryDisclosureDriveLink] = useState("");

  // Address
  const [addrLine1, setAddrLine1] = useState("");
  const [addrLine2, setAddrLine2] = useState("");
  const [addrLandmark, setAddrLandmark] = useState("");
  const [addrPincode, setAddrPincode] = useState("");

  // GPS
  const [gpsLat, setGpsLat] = useState("");
  const [gpsLng, setGpsLng] = useState("");
  const [gpsMapsUrl, setGpsMapsUrl] = useState("");

  // Contacts
  const [cntOffice, setCntOffice] = useState("");
  const [cntAdmission, setCntAdmission] = useState("");
  const [cntWhatsapp, setCntWhatsapp] = useState("");
  const [cntEmergency, setCntEmergency] = useState("");

  // Emails
  const [emlGeneral, setEmlGeneral] = useState("");
  const [emlAdmissions, setEmlAdmissions] = useState("");
  const [emlPrincipal, setEmlPrincipal] = useState("");

  // Principal
  const [prName, setPrName] = useState("");
  const [prMobile, setPrMobile] = useState("");
  const [prEmail, setPrEmail] = useState("");
  const [prImage, setPrImage] = useState("");
  const [prQualification, setPrQualification] = useState("");
  const [prMessage, setPrMessage] = useState("");

  // Socials
  const [scInstagram, setScInstagram] = useState("");
  const [scFacebook, setScFacebook] = useState("");
  const [scYoutube, setScYoutube] = useState("");
  const [scLinkedin, setScLinkedin] = useState("");
  const [scTwitter, setScTwitter] = useState("");

  // Lists & JSONs
  const [stagesOfSchooling, setStagesOfSchooling] = useState<string[]>([]);
  const [newStage, setNewStage] = useState("");
  const [classesOffered, setClassesOffered] = useState<string[]>([]);
  const [newClass, setNewClass] = useState("");

  // Carousel (Strictly 7 images)
  const [carouselImages, setCarouselImages] = useState<string[]>(Array(7).fill(""));
  const [carouselUploading, setCarouselUploading] = useState<boolean[]>(Array(7).fill(false));

  // Achievers
  const [successStories, setSuccessStories] = useState<Achiever[]>([]);
  const [achieverUploading, setAchieverUploading] = useState<boolean[]>([]);

  // Gallery (Max 25 images)
  const [studentImages, setStudentImages] = useState<string[]>([]);
  const [galleryUploading, setGalleryUploading] = useState(false);

  // Parent Testimonials
  const [parentTrust, setParentTrust] = useState<Testimonial[]>([]);
  const [parentUploading, setParentUploading] = useState<boolean[]>([]);

  // FAQs
  const [faqs, setFaqs] = useState<FaqItem[]>([]);

  // Other uploadings
  const [prImageUploading, setPrImageUploading] = useState(false);

  // Load School Data
  useEffect(() => {
    const fetchSchoolData = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/admin/schools/${schoolSlug}`);
        const result = await res.json();
        if (result.success && result.data) {
          const sch = result.data as School;
          setSchoolCode(sch.schoolCode || "");
          setSchoolName(sch.schoolName || "");
          setShortName(sch.shortName || "");
          setBoard(sch.board || "CBSE");
          setBoardAffiliation(sch.boardAffiliation || "");
          setAffiliationNumber(sch.affiliationNumber || "");
          setEstablishedYear(sch.establishedYear ? String(sch.establishedYear) : "");
          setType(sch.type || "FEEDER_CENTER");
          setCampusType(sch.campusType || "Urban");
          setCity(sch.city || "");
          setDistrict(sch.district || "");
          setState(sch.state || "Tamil Nadu");
          setWebsite(sch.website || "");
          setUptoGrade(sch.uptoGrade || "");
          setMandatoryDisclosureDriveLink(sch.mandatoryDisclosureDocumentDriveLink || "");

          setAddrLine1(sch.address?.line1 || "");
          setAddrLine2(sch.address?.line2 || "");
          setAddrLandmark(sch.address?.landmark || "");
          setAddrPincode(sch.address?.pincode || "");

          setGpsLat(sch.gpsLocation?.latitude ? String(sch.gpsLocation.latitude) : "");
          setGpsLng(sch.gpsLocation?.longitude ? String(sch.gpsLocation.longitude) : "");
          setGpsMapsUrl(sch.gpsLocation?.googleMapsUrl || "");

          setCntOffice(sch.contacts?.officeNumber || "");
          setCntAdmission(sch.contacts?.admissionNumber || "");
          setCntWhatsapp(sch.contacts?.whatsappNumber || "");
          setCntEmergency(sch.contacts?.emergencyNumber || "");

          setEmlGeneral(sch.emails?.general || "");
          setEmlAdmissions(sch.emails?.admissions || "");
          setEmlPrincipal(sch.emails?.principal || "");

          setPrName(sch.principal?.name || "");
          setPrMobile(sch.principal?.mobile || "");
          setPrEmail(sch.principal?.email || "");
          setPrImage(sch.principal?.image || "");
          setPrQualification(sch.principal?.qualification || "");
          setPrMessage(sch.principal?.message || "");

          setScInstagram(sch.socialMedia?.instagram || "");
          setScFacebook(sch.socialMedia?.facebook || "");
          setScYoutube(sch.socialMedia?.youtube || "");
          setScLinkedin(sch.socialMedia?.linkedin || "");
          setScTwitter(sch.socialMedia?.twitter || "");

          setStagesOfSchooling(sch.stagesOfSchooling || []);
          setClassesOffered(sch.classesOffered || []);

          // Initialize Carousel (Strictly 7 images)
          const rawCarousel = sch.carouselImages || [];
          const paddedCarousel = [...rawCarousel, ...Array(7).fill("")].slice(0, 7);
          setCarouselImages(paddedCarousel);

          setStudentImages(sch.studentImages || []);

          // Achievers (Success Stories)
          const stories = Array.isArray(sch.successStories) ? sch.successStories : [];
          setSuccessStories(stories);
          setAchieverUploading(Array(stories.length).fill(false));

          // Testimonials (Parent Trust)
          const trusts = Array.isArray(sch.parentTrust) ? sch.parentTrust : [];
          setParentTrust(trusts);
          setParentUploading(Array(trusts.length).fill(false));

          // FAQs
          const loadedFaqs = Array.isArray(sch.faqs) ? sch.faqs : [];
          setFaqs(loadedFaqs);
        } else {
          setFormError(result.error || "Failed to load school details.");
        }
      } catch (err) {
        setFormError("Error fetching school details.");
      } finally {
        setLoading(false);
      }
    };

    if (schoolSlug) {
      fetchSchoolData();
    }
  }, [schoolSlug]);

  // Image Upload Helper
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });
    const json = await res.json();
    if (json.success && json.url) {
      return json.url;
    }
    throw new Error(json.error || "Failed to upload image.");
  };

  // Carousel image upload
  const handleCarouselUpload = async (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCarouselUploading((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });

    try {
      const url = await uploadImage(file);
      setCarouselImages((prev) => {
        const next = [...prev];
        next[idx] = url;
        return next;
      });
    } catch (err: any) {
      alert(err.message || "Failed to upload image.");
    } finally {
      setCarouselUploading((prev) => {
        const next = [...prev];
        next[idx] = false;
        return next;
      });
    }
  };

  // Principal image upload
  const handlePrincipalUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPrImageUploading(true);
    try {
      const url = await uploadImage(file);
      setPrImage(url);
    } catch (err: any) {
      alert(err.message || "Failed to upload principal image.");
    } finally {
      setPrImageUploading(false);
    }
  };

  // Gallery image upload
  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (studentImages.length >= 25) {
      alert("You can manage up to 25 images only.");
      return;
    }

    setGalleryUploading(true);
    try {
      const url = await uploadImage(file);
      setStudentImages((prev) => [...prev, url]);
    } catch (err: any) {
      alert(err.message || "Failed to upload gallery image.");
    } finally {
      setGalleryUploading(false);
    }
  };

  // Achiever image upload
  const handleAchieverUpload = async (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAchieverUploading((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });

    try {
      const url = await uploadImage(file);
      setSuccessStories((prev) => {
        const next = [...prev];
        next[idx] = { ...next[idx], image: url };
        return next;
      });
    } catch (err: any) {
      alert(err.message || "Failed to upload image.");
    } finally {
      setAchieverUploading((prev) => {
        const next = [...prev];
        next[idx] = false;
        return next;
      });
    }
  };

  // Testimonial image upload
  const handleTestimonialUpload = async (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setParentUploading((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });

    try {
      const url = await uploadImage(file);
      setParentTrust((prev) => {
        const next = [...prev];
        next[idx] = { ...next[idx], image: url };
        return next;
      });
    } catch (err: any) {
      alert(err.message || "Failed to upload image.");
    } finally {
      setParentUploading((prev) => {
        const next = [...prev];
        next[idx] = false;
        return next;
      });
    }
  };

  // Drag and Drop Logic (HTML5 API)
  const handleDragStart = (e: React.DragEvent, index: number, sectionType: string) => {
    e.dataTransfer.setData("text/plain", JSON.stringify({ index, sectionType }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (
    e: React.DragEvent,
    targetIndex: number,
    sectionType: string,
    array: any[],
    setArray: (val: any[]) => void
  ) => {
    e.preventDefault();
    const dataStr = e.dataTransfer.getData("text/plain");
    if (!dataStr) return;
    try {
      const data = JSON.parse(dataStr);
      if (data.sectionType !== sectionType) return;
      const sourceIndex = data.index;
      if (sourceIndex === targetIndex) return;

      const newArray = [...array];
      const [removed] = newArray.splice(sourceIndex, 1);
      newArray.splice(targetIndex, 0, removed);
      setArray(newArray);
    } catch (err) {
      console.error("Drag and drop failed:", err);
    }
  };

  // Stage Tag Handlers
  const handleAddStage = () => {
    if (newStage.trim() && !stagesOfSchooling.includes(newStage.trim())) {
      setStagesOfSchooling((prev) => [...prev, newStage.trim()]);
      setNewStage("");
    }
  };

  const handleRemoveStage = (val: string) => {
    setStagesOfSchooling((prev) => prev.filter((item) => item !== val));
  };

  // Class Tag Handlers
  const handleAddClass = () => {
    if (newClass.trim() && !classesOffered.includes(newClass.trim())) {
      setClassesOffered((prev) => [...prev, newClass.trim()]);
      setNewClass("");
    }
  };

  const handleRemoveClass = (val: string) => {
    setClassesOffered((prev) => prev.filter((item) => item !== val));
  };

  // Save handler
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!schoolCode || !schoolName || !shortName || !city || !district || !state || !addrLine1 || !addrPincode || !cntOffice || !cntAdmission || !emlGeneral || !emlAdmissions || !prName || !prMobile || !prEmail || !website) {
      setFormError("Please fill in all required fields in the core section.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSaving(true);

    // Save only valid non-empty carousel URLs
    const cleanedCarousel = carouselImages.filter((img) => img.trim() !== "");

    const payload = {
      schoolCode,
      schoolName,
      shortName,
      board,
      boardAffiliation: boardAffiliation || null,
      affiliationNumber: affiliationNumber || null,
      establishedYear: establishedYear || null,
      type,
      campusType,
      city,
      district,
      state,
      website,
      uptoGrade: uptoGrade || null,
      mandatoryDisclosureDocumentDriveLink: mandatoryDisclosureDriveLink || null,
      address: {
        line1: addrLine1,
        line2: addrLine2 || "",
        landmark: addrLandmark || "",
        pincode: addrPincode,
      },
      gpsLocation: {
        latitude: gpsLat || "",
        longitude: gpsLng || "",
        googleMapsUrl: gpsMapsUrl || "",
      },
      contacts: {
        officeNumber: cntOffice,
        admissionNumber: cntAdmission,
        whatsappNumber: cntWhatsapp || "",
        emergencyNumber: cntEmergency || "",
      },
      emails: {
        general: emlGeneral,
        admissions: emlAdmissions,
        principal: emlPrincipal || "",
      },
      principal: {
        name: prName,
        mobile: prMobile,
        email: prEmail,
        image: prImage || "",
        qualification: prQualification || "",
        message: prMessage || "",
      },
      socialMedia: {
        instagram: scInstagram || "",
        facebook: scFacebook || "",
        youtube: scYoutube || "",
        linkedin: scLinkedin || "",
        twitter: scTwitter || "",
      },
      carouselImages: cleanedCarousel,
      studentImages,
      stagesOfSchooling,
      classesOffered,
      successStories,
      parentTrust,
      faqs,
    };

    try {
      const res = await fetch(`/api/admin/schools/${schoolSlug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        setFormSuccess("School profile updated successfully!");
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => {
          router.push("/admin/schools");
        }, 1500);
      } else {
        setFormError(json.error || "Failed to save details.");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      setFormError("API communication error.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#13161c] text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 text-brand-red animate-spin" />
          <span className="text-xs font-bold uppercase tracking-wider text-white/50">
            Loading school profile details...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#13161c] text-white pb-24 font-sans">
      {/* Top sticky action banner */}
      <div className="sticky top-0 z-30 bg-[#171c24]/90 backdrop-blur-xs border-b border-white/5 h-[70px] px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/admin/schools")}
            className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-heading font-black uppercase tracking-wider">
              Edit Campus Profile
            </h1>
            <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest hidden sm:block">
              {schoolCode} • {schoolName}
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-dark text-white text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
        >
          {saving ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Saving Profile...
            </>
          ) : (
            "Save Changes"
          )}
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {formError && (
          <div className="p-4 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-xl text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            {formError}
          </div>
        )}
        {formSuccess && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            {formSuccess}
          </div>
        )}

        {/* Section 1: Core details & School Information */}
        <section className="bg-[#171c24] border border-white/5 rounded-3xl p-6 space-y-6">
          <h2 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            1. Core details & School Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                School Name *
              </label>
              <input
                type="text"
                required
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="ACHARIYA BALA SIKSHA MANDIR"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                School Code *
              </label>
              <input
                type="text"
                required
                value={schoolCode}
                onChange={(e) => setSchoolCode(e.target.value)}
                placeholder="ABSM-ADYAR"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Short Display Name *
              </label>
              <input
                type="text"
                required
                value={shortName}
                onChange={(e) => setShortName(e.target.value)}
                placeholder="ABSM Adyar"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Affiliation Board *
              </label>
              <select
                value={board}
                onChange={(e) => setBoard(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
              >
                {BOARDS.map((b) => (
                  <option key={b} value={b} className="bg-[#171c24]">
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Board Affiliation (Optional)
              </label>
              <input
                type="text"
                value={boardAffiliation}
                onChange={(e) => setBoardAffiliation(e.target.value)}
                placeholder="Central Board of Secondary Education"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Affiliation Number (Optional)
              </label>
              <input
                type="text"
                value={affiliationNumber}
                onChange={(e) => setAffiliationNumber(e.target.value)}
                placeholder="1930432"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Established Year (Optional)
              </label>
              <input
                type="text"
                value={establishedYear}
                onChange={(e) => setEstablishedYear(e.target.value)}
                placeholder="2010"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                School Type *
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t} className="bg-[#171c24]">
                    {t.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Campus Type *
              </label>
              <select
                value={campusType}
                onChange={(e) => setCampusType(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
              >
                {CAMPUS_TYPES.map((c) => (
                  <option key={c} value={c} className="bg-[#171c24]">
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                City *
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Chennai"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                District *
              </label>
              <input
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Chennai"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                State *
              </label>
              <input
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="Tamil Nadu"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5 col-span-1 md:col-span-2">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                School Website Link *
              </label>
              <input
                type="text"
                required
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://www.achariyachennai.com/"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Up to Grade (Optional)
              </label>
              <input
                type="text"
                value={uptoGrade}
                onChange={(e) => setUptoGrade(e.target.value)}
                placeholder="Mont 2 / Grade XII"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Mandatory Disclosure Drive Link (Optional)
              </label>
              <input
                type="text"
                value={mandatoryDisclosureDriveLink}
                onChange={(e) => setMandatoryDisclosureDriveLink(e.target.value)}
                placeholder="Google Drive link"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
              />
            </div>
          </div>

          {/* Address nested */}
          <div className="p-4 bg-white/2 border border-white/5 rounded-2xl space-y-4">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-red" />
              Address Details
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 col-span-1 md:col-span-2">
                <label className="text-[9px] font-bold text-white/50 uppercase">Address Line 1 *</label>
                <input
                  type="text"
                  required
                  value={addrLine1}
                  onChange={(e) => setAddrLine1(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Address Line 2</label>
                <input
                  type="text"
                  value={addrLine2}
                  onChange={(e) => setAddrLine2(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Landmark</label>
                <input
                  type="text"
                  value={addrLandmark}
                  onChange={(e) => setAddrLandmark(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Pincode *</label>
                <input
                  type="text"
                  required
                  value={addrPincode}
                  onChange={(e) => setAddrPincode(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* GPS Coordinates nested */}
          <div className="p-4 bg-white/2 border border-white/5 rounded-2xl space-y-4">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-brand-red" />
              GPS Mapping Coordinates
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Latitude</label>
                <input
                  type="text"
                  value={gpsLat}
                  onChange={(e) => setGpsLat(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Longitude</label>
                <input
                  type="text"
                  value={gpsLng}
                  onChange={(e) => setGpsLng(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Google Maps URL</label>
                <input
                  type="text"
                  value={gpsMapsUrl}
                  onChange={(e) => setGpsMapsUrl(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Contacts nested */}
          <div className="p-4 bg-white/2 border border-white/5 rounded-2xl space-y-4">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-brand-red" />
              Contact Directories
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Office Line *</label>
                <input
                  type="text"
                  required
                  value={cntOffice}
                  onChange={(e) => setCntOffice(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Admission Contact *</label>
                <input
                  type="text"
                  required
                  value={cntAdmission}
                  onChange={(e) => setCntAdmission(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">WhatsApp Help Desk</label>
                <input
                  type="text"
                  value={cntWhatsapp}
                  onChange={(e) => setCntWhatsapp(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Emergency Backup Line</label>
                <input
                  type="text"
                  value={cntEmergency}
                  onChange={(e) => setCntEmergency(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Emails nested */}
          <div className="p-4 bg-white/2 border border-white/5 rounded-2xl space-y-4">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-brand-red" />
              Official Email Boxes
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">General Office Email *</label>
                <input
                  type="email"
                  required
                  value={emlGeneral}
                  onChange={(e) => setEmlGeneral(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Admissions Desk *</label>
                <input
                  type="email"
                  required
                  value={emlAdmissions}
                  onChange={(e) => setEmlAdmissions(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-white/50 uppercase">Principal Inbox</label>
                <input
                  type="email"
                  value={emlPrincipal}
                  onChange={(e) => setEmlPrincipal(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Socials nested */}
          <div className="p-4 bg-white/2 border border-white/5 rounded-2xl space-y-4">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
              Social Media Handles & Links
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/50 font-bold">Instagram</label>
                <input
                  type="text"
                  value={scInstagram}
                  onChange={(e) => setScInstagram(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/50 font-bold">Facebook</label>
                <input
                  type="text"
                  value={scFacebook}
                  onChange={(e) => setScFacebook(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/50 font-bold">YouTube</label>
                <input
                  type="text"
                  value={scYoutube}
                  onChange={(e) => setScYoutube(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/50 font-bold">LinkedIn</label>
                <input
                  type="text"
                  value={scLinkedin}
                  onChange={(e) => setScLinkedin(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/50 font-bold">Twitter / X</label>
                <input
                  type="text"
                  value={scTwitter}
                  onChange={(e) => setScTwitter(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Schooling stages & Classes nested */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Stages of Schooling
              </label>
              <div className="flex flex-wrap gap-2 p-3 bg-white/2 border border-white/5 rounded-xl">
                {stagesOfSchooling.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-white"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveStage(tag)}
                      className="text-white/40 hover:text-brand-red cursor-pointer font-bold text-[10px]"
                    >
                      ×
                    </button>
                  </span>
                ))}
                <div className="flex gap-2 items-center ml-1">
                  <input
                    type="text"
                    placeholder="Add Stage"
                    value={newStage}
                    onChange={(e) => setNewStage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddStage();
                      }
                    }}
                    className="bg-transparent border-b border-white/20 px-1 py-0.5 text-xs text-white focus:outline-none focus:border-brand-red max-w-[80px]"
                  />
                  <button
                    type="button"
                    onClick={handleAddStage}
                    className="text-xs font-bold text-brand-yellow hover:text-white"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                Classes Offered
              </label>
              <div className="flex flex-wrap gap-2 p-3 bg-white/2 border border-white/5 rounded-xl">
                {classesOffered.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-white"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveClass(tag)}
                      className="text-white/40 hover:text-brand-red cursor-pointer font-bold text-[10px]"
                    >
                      ×
                    </button>
                  </span>
                ))}
                <div className="flex gap-2 items-center ml-1">
                  <input
                    type="text"
                    placeholder="Add Class"
                    value={newClass}
                    onChange={(e) => setNewClass(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddClass();
                      }
                    }}
                    className="bg-transparent border-b border-white/20 px-1 py-0.5 text-xs text-white focus:outline-none focus:border-brand-red max-w-[80px]"
                  />
                  <button
                    type="button"
                    onClick={handleAddClass}
                    className="text-xs font-bold text-brand-yellow hover:text-white"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Carousel Images Management */}
        <section className="bg-[#171c24] border border-white/5 rounded-3xl p-6 space-y-6">
          <h2 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2 flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            2. Carousel Images Management (Strictly 7 Images)
          </h2>
          <p className="text-[10px] text-white/50 italic pl-1 leading-relaxed">
            * Drag and drop the slide slots below to reorder their layout position on the homepage hero section.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {carouselImages.map((img, idx) => (
              <div
                key={idx}
                draggable
                onDragStart={(e) => handleDragStart(e, idx, "carousel")}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, idx, "carousel", carouselImages, setCarouselImages)}
                className="relative bg-white/2 border border-white/10 rounded-2xl p-4 aspect-[4/3] flex flex-col justify-between items-center group cursor-grab active:cursor-grabbing hover:border-brand-red/40 transition-colors shadow-inner"
              >
                <div className="absolute top-2 left-3 text-[10px] font-mono text-white/40 font-bold uppercase">
                  Slot #{idx + 1}
                </div>

                {img ? (
                  <>
                    <div className="relative w-full h-full rounded-lg overflow-hidden border border-white/5 mt-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt={`Slide ${idx + 1}`} className="object-cover w-full h-full" />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setCarouselImages((prev) => {
                          const next = [...prev];
                          next[idx] = "";
                          return next;
                        })
                      }
                      className="absolute top-2 right-2 p-1.5 bg-brand-red rounded-lg text-white hover:bg-brand-red-dark transition-colors cursor-pointer"
                      title="Clear image"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full w-full mt-2 text-white/20">
                    <ImageIcon className="w-6 h-6 mb-2" />
                    <span className="text-[9px] uppercase font-bold tracking-wider">Empty Slot</span>
                  </div>
                )}

                {/* Upload Action overlay */}
                <div className="relative w-full mt-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleCarouselUpload(e, idx)}
                    disabled={carouselUploading[idx]}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <button
                    type="button"
                    disabled={carouselUploading[idx]}
                    className="w-full py-1.5 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-bold text-white flex items-center justify-center gap-1 transition-colors"
                  >
                    {carouselUploading[idx] ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Upload className="w-3 h-3" />
                    )}
                    Upload Image
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: School Achievers Section */}
        <section className="bg-[#171c24] border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold flex items-center gap-2">
              <Award className="w-4 h-4" />
              3. School Achievers Section (Success Stories)
            </h2>
            <button
              type="button"
              onClick={() => {
                setSuccessStories((prev) => [
                  ...prev,
                  { name: "", accolade: "", venue: "", image: "" }
                ]);
                setAchieverUploading((prev) => [...prev, false]);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-red/10 border border-brand-red/20 hover:bg-brand-red text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Achiever
            </button>
          </div>

          {successStories.length === 0 ? (
            <div className="p-8 text-center text-white/30 text-xs italic">
              No achievers/success stories added yet. Click &quot;Add Achiever&quot; to build.
            </div>
          ) : (
            <div className="space-y-4">
              {successStories.map((story, idx) => (
                <div
                  key={idx}
                  draggable
                  onDragStart={(e) => handleDragStart(e, idx, "achievers")}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, idx, "achievers", successStories, setSuccessStories)}
                  className="bg-white/2 border border-white/5 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-start md:items-center relative group cursor-grab active:cursor-grabbing hover:border-brand-red/25 transition-all shadow-md"
                >
                  <div className="absolute top-2 right-2 flex gap-1 items-center opacity-40 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => {
                        setSuccessStories((prev) => prev.filter((_, i) => i !== idx));
                        setAchieverUploading((prev) => prev.filter((_, i) => i !== idx));
                      }}
                      className="p-1.5 bg-brand-red/20 text-brand-red hover:bg-brand-red hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Left Column: Image Upload */}
                  <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-xl relative flex-shrink-0 flex items-center justify-center overflow-hidden">
                    {story.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={story.image} alt={story.name || "Achiever"} className="object-cover w-full h-full" />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-white/25" />
                    )}

                    <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-[9px] font-bold">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleAchieverUpload(e, idx)}
                        disabled={achieverUploading[idx]}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      {achieverUploading[idx] ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <>
                          <Upload className="w-3 h-3 mb-1" />
                          Upload
                        </>
                      )}
                    </div>
                  </div>

                  {/* Right Fields Column */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3 w-full pr-8">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-white/40 uppercase">Achiever Name *</label>
                      <input
                        type="text"
                        required
                        value={story.name}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSuccessStories((prev) => {
                            const next = [...prev];
                            next[idx].name = val;
                            return next;
                          });
                        }}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full bg-[#13161c]/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-white/40 uppercase">Achievement *</label>
                      <input
                        type="text"
                        required
                        value={story.accolade}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSuccessStories((prev) => {
                            const next = [...prev];
                            next[idx].accolade = val;
                            return next;
                          });
                        }}
                        placeholder="e.g. Gold Medalist (State Yoga)"
                        className="w-full bg-[#13161c]/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-white/40 uppercase">Venue *</label>
                      <input
                        type="text"
                        required
                        value={story.venue}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSuccessStories((prev) => {
                            const next = [...prev];
                            next[idx].venue = val;
                            return next;
                          });
                        }}
                        placeholder="e.g. Chennai Sports Center"
                        className="w-full bg-[#13161c]/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 4: School Gallery Section */}
        <section className="bg-[#171c24] border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              4. School Gallery Section (Student Gallery - Max 25 Images)
            </h2>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleGalleryUpload}
                disabled={galleryUploading || studentImages.length >= 25}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:pointer-events-none"
              />
              <button
                type="button"
                disabled={galleryUploading || studentImages.length >= 25}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-red/10 border border-brand-red/20 hover:bg-brand-red text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer disabled:opacity-30"
              >
                {galleryUploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
                Upload Photo
              </button>
            </div>
          </div>

          {studentImages.length === 0 ? (
            <div className="p-8 text-center text-white/30 text-xs italic">
              No gallery images added yet. Click &quot;Upload Photo&quot; to build.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {studentImages.map((img, idx) => (
                <div
                  key={idx}
                  draggable
                  onDragStart={(e) => handleDragStart(e, idx, "gallery")}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, idx, "gallery", studentImages, setStudentImages)}
                  className="relative bg-white/2 border border-white/10 rounded-2xl p-2 aspect-square flex flex-col justify-between items-center group cursor-grab active:cursor-grabbing hover:border-brand-red/40 transition-colors shadow-inner"
                >
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-white/5 bg-[#13161c]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={`Gallery ${idx + 1}`} className="object-cover w-full h-full" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setStudentImages((prev) => prev.filter((_, i) => i !== idx))}
                    className="absolute top-3 right-3 p-1.5 bg-brand-red rounded-lg text-white hover:bg-brand-red-dark opacity-0 group-hover:opacity-100 transition-all cursor-pointer shadow-md"
                    title="Delete image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 5: Principal Management Section */}
        <section className="bg-[#171c24] border border-white/5 rounded-3xl p-6 space-y-6">
          <h2 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2 flex items-center gap-2">
            <User className="w-4 h-4" />
            5. Principal Management Section
          </h2>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Left: Avatar Upload */}
            <div className="flex flex-col items-center gap-3">
              <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest">
                Profile Photo
              </label>
              <div className="w-32 h-32 bg-white/5 border border-white/10 rounded-full relative overflow-hidden flex items-center justify-center">
                {prImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={prImage} alt="Principal avatar" className="object-cover w-full h-full" />
                ) : (
                  <User className="w-8 h-8 text-white/20" />
                )}

                <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-[10px] font-bold">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePrincipalUpload}
                    disabled={prImageUploading}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {prImageUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mb-1" />
                      Upload
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Input fields */}
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Principal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={prName}
                    onChange={(e) => setPrName(e.target.value)}
                    placeholder="Mrs. ESTHER BHAGYAM"
                    className="w-full bg-[#13161c]/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Qualification (Optional)
                  </label>
                  <input
                    type="text"
                    value={prQualification}
                    onChange={(e) => setPrQualification(e.target.value)}
                    placeholder="M.A., M.Ed., Ph.D."
                    className="w-full bg-[#13161c]/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Mobile Contact *
                  </label>
                  <input
                    type="text"
                    required
                    value={prMobile}
                    onChange={(e) => setPrMobile(e.target.value)}
                    className="w-full bg-[#13161c]/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={prEmail}
                    onChange={(e) => setPrEmail(e.target.value)}
                    className="w-full bg-[#13161c]/50 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                  Message from the Principal
                </label>
                <textarea
                  rows={4}
                  value={prMessage}
                  onChange={(e) => setPrMessage(e.target.value)}
                  placeholder="Enter message details here..."
                  className="w-full bg-[#13161c]/50 border border-white/10 rounded-xl px-4 py-3 text-xs text-white font-sans leading-relaxed"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Parent Testimonials Section */}
        <section className="bg-[#171c24] border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              6. Parent Testimonials Section Management (Parent Trust)
            </h2>
            <button
              type="button"
              onClick={() => {
                setParentTrust((prev) => [
                  ...prev,
                  { name: "", role: "", text: "", image: "" }
                ]);
                setParentUploading((prev) => [...prev, false]);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-red/10 border border-brand-red/20 hover:bg-brand-red text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Testimonial
            </button>
          </div>

          {parentTrust.length === 0 ? (
            <div className="p-8 text-center text-white/30 text-xs italic">
              No parent testimonials added yet. Click &quot;Add Testimonial&quot; to build.
            </div>
          ) : (
            <div className="space-y-4">
              {parentTrust.map((t, idx) => (
                <div
                  key={idx}
                  draggable
                  onDragStart={(e) => handleDragStart(e, idx, "parentTrust")}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, idx, "parentTrust", parentTrust, setParentTrust)}
                  className="bg-white/2 border border-white/5 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-start md:items-center relative group cursor-grab active:cursor-grabbing hover:border-brand-red/25 transition-all shadow-md"
                >
                  <div className="absolute top-2 right-2 flex gap-1 items-center opacity-40 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => {
                        setParentTrust((prev) => prev.filter((_, i) => i !== idx));
                        setParentUploading((prev) => prev.filter((_, i) => i !== idx));
                      }}
                      className="p-1.5 bg-brand-red/20 text-brand-red hover:bg-brand-red hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Image Upload */}
                  <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full relative flex-shrink-0 flex items-center justify-center overflow-hidden">
                    {t.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={t.image} alt={t.name || "Parent"} className="object-cover w-full h-full" />
                    ) : (
                      <User className="w-5 h-5 text-white/25" />
                    )}

                    <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-[8px] font-bold">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleTestimonialUpload(e, idx)}
                        disabled={parentUploading[idx]}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      {parentUploading[idx] ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <>
                          <Upload className="w-2.5 h-2.5 mb-0.5" />
                          Upload
                        </>
                      )}
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-3 w-full pr-8">
                    <div className="md:col-span-4 space-y-1">
                      <label className="text-[9px] font-bold text-white/40 uppercase">Parent Name</label>
                      <input
                        type="text"
                        required
                        value={t.name}
                        onChange={(e) => {
                          const val = e.target.value;
                          setParentTrust((prev) => {
                            const next = [...prev];
                            next[idx].name = val;
                            return next;
                          });
                        }}
                        placeholder="e.g. Meera R."
                        className="w-full bg-[#13161c]/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div className="md:col-span-8 space-y-1">
                      <label className="text-[9px] font-bold text-white/40 uppercase">Role (Parent of Student ?)</label>
                      <input
                        type="text"
                        required
                        value={t.role}
                        onChange={(e) => {
                          const val = e.target.value;
                          setParentTrust((prev) => {
                            const next = [...prev];
                            next[idx].role = val;
                            return next;
                          });
                        }}
                        placeholder="e.g. Parent of Mont 2 Student"
                        className="w-full bg-[#13161c]/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div className="md:col-span-12 space-y-1">
                      <label className="text-[9px] font-bold text-white/40 uppercase">Testimonial Message</label>
                      <textarea
                        rows={2}
                        required
                        value={t.text}
                        onChange={(e) => {
                          const val = e.target.value;
                          setParentTrust((prev) => {
                            const next = [...prev];
                            next[idx].text = val;
                            return next;
                          });
                        }}
                        placeholder="Enter parent feedback text..."
                        className="w-full bg-[#13161c]/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-sans"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 7: FAQ Management Section */}
        <section className="bg-[#171c24] border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h2 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold flex items-center gap-2">
              <HelpCircle className="w-4 h-4" />
              7. FAQ Management Section
            </h2>
            <button
              type="button"
              onClick={() => {
                setFaqs((prev) => [
                  ...prev,
                  { question: "", answer: "" }
                ]);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-red/10 border border-brand-red/20 hover:bg-brand-red text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add FAQ Item
            </button>
          </div>

          {faqs.length === 0 ? (
            <div className="p-8 text-center text-white/30 text-xs italic">
              No FAQ items added yet. Click &quot;Add FAQ Item&quot; to build.
            </div>
          ) : (
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  draggable
                  onDragStart={(e) => handleDragStart(e, idx, "faqs")}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, idx, "faqs", faqs, setFaqs)}
                  className="bg-white/2 border border-white/5 p-4 rounded-2xl flex flex-col gap-3 relative group cursor-grab active:cursor-grabbing hover:border-brand-red/25 transition-all shadow-md"
                >
                  <div className="absolute top-2 right-2 flex gap-1 items-center opacity-40 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => {
                        setFaqs((prev) => prev.filter((_, i) => i !== idx));
                      }}
                      className="p-1.5 bg-brand-red/20 text-brand-red hover:bg-brand-red hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1 pr-8">
                    <label className="text-[9px] font-bold text-white/40 uppercase">Question</label>
                    <input
                      type="text"
                      required
                      value={faq.question}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFaqs((prev) => {
                          const next = [...prev];
                          next[idx].question = val;
                          return next;
                        });
                      }}
                      placeholder="e.g. What is the admission procedure?"
                      className="w-full bg-[#13161c]/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1 pr-8">
                    <label className="text-[9px] font-bold text-white/40 uppercase">Answer</label>
                    <textarea
                      rows={2}
                      required
                      value={faq.answer}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFaqs((prev) => {
                          const next = [...prev];
                          next[idx].answer = val;
                          return next;
                        });
                      }}
                      placeholder="Enter the FAQ answer content..."
                      className="w-full bg-[#13161c]/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-sans"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
