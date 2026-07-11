"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { slugify } from "@/utils/slugify";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Loader2,
  AlertTriangle,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  User,
  Globe,
  PlusCircle,
  MinusCircle,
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
}

interface SocialMedia {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  linkedin?: string;
  twitter?: string;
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
  studentImages?: string[];
  infraImages?: string[];
  stagesOfSchooling: string[];
  classesOffered: string[];
  uptoGrade?: string;
  mandatoryDisclosureDocumentDriveLink?: string;
  successStories?: string[];
  parentTrust?: string[];
}

const BOARDS = ["CBSE", "State Board", "ICSE", "Montessori", "Other"];
const TYPES = ["FEEDER_CENTER", "PRIMARY_SCHOOL", "HIGH_SCHOOL", "HIGHER_SECONDARY"];
const CAMPUS_TYPES = ["Urban", "Rural", "Suburban"];

const isValidUrl = (url: string) => {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (e) {
    return false;
  }
};

export default function SchoolsCrudPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Filters
  const [filterCity, setFilterCity] = useState("All");
  const [filterBoard, setFilterBoard] = useState("All");
  const [filterType, setFilterType] = useState("All");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Form Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);

  // Form Core Fields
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

  // Address fields
  const [addrLine1, setAddrLine1] = useState("");
  const [addrLine2, setAddrLine2] = useState("");
  const [addrLandmark, setAddrLandmark] = useState("");
  const [addrPincode, setAddrPincode] = useState("");

  // GPS Location fields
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

  // Social Media
  const [scInstagram, setScInstagram] = useState("");
  const [scFacebook, setScFacebook] = useState("");
  const [scYoutube, setScYoutube] = useState("");
  const [scLinkedin, setScLinkedin] = useState("");
  const [scTwitter, setScTwitter] = useState("");

  // Image arrays
  const [carouselImages, setCarouselImages] = useState<string[]>([]);
  const [newCarouselUrl, setNewCarouselUrl] = useState("");

  const [studentImages, setStudentImages] = useState<string[]>([]);
  const [newStudentUrl, setNewStudentUrl] = useState("");

  const [infraImages, setInfraImages] = useState<string[]>([]);
  const [newInfraUrl, setNewInfraUrl] = useState("");

  // Stages & Classes
  const [stagesOfSchooling, setStagesOfSchooling] = useState<string[]>([]);
  const [newStageInput, setNewStageInput] = useState("");

  const [classesOffered, setClassesOffered] = useState<string[]>([]);
  const [newClassInput, setNewClassInput] = useState("");

  // Alerts
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // Delete Confirm Modal
  const [deleteTarget, setDeleteTarget] = useState<School | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchSchools = async () => {
    setLoading(true);
    try {
      const q = searchTerm ? `?q=${encodeURIComponent(searchTerm)}` : "";
      const res = await fetch(`/api/admin/schools${q}`);
      const json = await res.json();
      if (json.success) {
        setSchools(json.data);
      }
    } catch (err) {
      console.error("Failed to load schools:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchools();
  }, [searchTerm]);

  useEffect(() => {
    if (searchParams.get("create") === "true") {
      handleOpenCreateModal();
      router.replace("/admin/schools");
    }
  }, [searchParams]);

  // Unique cities list for filter
  const uniqueCities = Array.from(new Set(schools.map((s) => s.city))).sort();

  const handleOpenCreateModal = () => {
    setEditingSchool(null);
    setSchoolCode("");
    setSchoolName("");
    setShortName("");
    setBoard("CBSE");
    setBoardAffiliation("");
    setAffiliationNumber("");
    setEstablishedYear("");
    setType("FEEDER_CENTER");
    setCampusType("Urban");
    setCity("");
    setDistrict("");
    setState("Tamil Nadu");
    setWebsite("");
    setUptoGrade("");
    setMandatoryDisclosureDriveLink("");

    setAddrLine1("");
    setAddrLine2("");
    setAddrLandmark("");
    setAddrPincode("");

    setGpsLat("");
    setGpsLng("");
    setGpsMapsUrl("");

    setCntOffice("");
    setCntAdmission("");
    setCntWhatsapp("");
    setCntEmergency("");

    setEmlGeneral("");
    setEmlAdmissions("");
    setEmlPrincipal("");

    setPrName("");
    setPrMobile("");
    setPrEmail("");
    setPrImage("");

    setScInstagram("");
    setScFacebook("");
    setScYoutube("");
    setScLinkedin("");
    setScTwitter("");

    setCarouselImages([]);
    setStudentImages([]);
    setInfraImages([]);
    setStagesOfSchooling(["PRE-MONTESSORI", "MONTESSORI"]);
    setClassesOffered(["Pre-Mont", "Mont 1", "Mont 2"]);

    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (sch: School) => {
    setEditingSchool(sch);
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

    setScInstagram(sch.socialMedia?.instagram || "");
    setScFacebook(sch.socialMedia?.facebook || "");
    setScYoutube(sch.socialMedia?.youtube || "");
    setScLinkedin(sch.socialMedia?.linkedin || "");
    setScTwitter(sch.socialMedia?.twitter || "");

    setCarouselImages(sch.carouselImages || []);
    setStudentImages(sch.studentImages || []);
    setInfraImages(sch.infraImages || []);
    setStagesOfSchooling(sch.stagesOfSchooling || []);
    setClassesOffered(sch.classesOffered || []);

    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    // Basic fields validation
    if (!schoolCode || !schoolName || !shortName || !city || !district || !state || !addrLine1 || !addrPincode || !cntOffice || !cntAdmission || !emlGeneral || !emlAdmissions || !prName || !prMobile || !prEmail || !website) {
      setFormError("Please fill in all required fields.");
      return;
    }

    // URL validations
    if (!isValidUrl(website)) {
      setFormError("Website must be a valid URL (including http:// or https://).");
      return;
    }
    if (gpsMapsUrl && !isValidUrl(gpsMapsUrl)) {
      setFormError("Google Maps URL must be a valid URL.");
      return;
    }
    if (prImage && !isValidUrl(prImage)) {
      setFormError("Principal profile image URL must be a valid URL.");
      return;
    }
    if (mandatoryDisclosureDriveLink && !isValidUrl(mandatoryDisclosureDriveLink)) {
      setFormError("Mandatory disclosure document link must be a valid URL.");
      return;
    }
    // Social URLs check
    const socialUrls = [scInstagram, scFacebook, scYoutube, scLinkedin, scTwitter];
    for (const url of socialUrls) {
      if (url && !isValidUrl(url)) {
        setFormError("All social media profiles must contain valid URLs.");
        return;
      }
    }

    // Pincode validation (numeric check)
    if (isNaN(Number(addrPincode)) || addrPincode.trim().length < 5) {
      setFormError("Please enter a valid numeric Pincode.");
      return;
    }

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
      },
      socialMedia: {
        instagram: scInstagram || "",
        facebook: scFacebook || "",
        youtube: scYoutube || "",
        linkedin: scLinkedin || "",
        twitter: scTwitter || "",
      },
      carouselImages,
      studentImages,
      infraImages,
      stagesOfSchooling,
      classesOffered,
    };

    try {
      const method = editingSchool ? "PUT" : "POST";
      const endpoint = editingSchool ? `/api/admin/schools/${editingSchool.id}` : "/api/admin/schools";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        setFormSuccess(editingSchool ? "School updated successfully!" : "School created successfully!");
        fetchSchools();
        setTimeout(() => {
          setIsModalOpen(false);
        }, 1500);
      } else {
        setFormError(json.error || "Failed to submit request.");
      }
    } catch (err) {
      setFormError("API request error.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const res = await fetch(`/api/admin/schools/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        setDeleteTarget(null);
        fetchSchools();
      } else {
        alert(json.error || "Failed to delete school.");
      }
    } catch (err) {
      console.error(err);
      alert("Error occurred deleting school.");
    } finally {
      setDeleteLoading(false);
    }
  };

  // Filter logic
  const filteredSchools = schools.filter((sch) => {
    const matchesSearch =
      searchTerm === "" ||
      sch.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sch.schoolCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sch.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = filterCity === "All" || sch.city === filterCity;
    const matchesBoard = filterBoard === "All" || sch.board === filterBoard;
    const matchesType = filterType === "All" || sch.type === filterType;

    return matchesSearch && matchesCity && matchesBoard && matchesType;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredSchools.length / itemsPerPage);
  const paginatedSchools = filteredSchools.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 font-sans text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-heading font-black uppercase tracking-wider">
            Campuses & Schools CRUD
          </h1>
          <p className="text-xs text-white/50">
            Create, edit, and delete ACHARIYA school campuses, contact directories, and images.
          </p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="px-5 py-3 bg-brand-red hover:bg-brand-red-dark text-white rounded-2xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-2 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Add School Campus
        </button>
      </div>

      {/* Filters & Search Row */}
      <div className="bg-[#151515] border border-white/5 rounded-3xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-white/40" />
            </span>
            <input
              type="text"
              placeholder="Search campuses by name, city, or code..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
            />
          </div>

          {/* Filter options */}
          <div className="grid grid-cols-3 gap-3">
            {/* City */}
            <select
              value={filterCity}
              onChange={(e) => {
                setFilterCity(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-[#0f0f10] text-xs font-semibold rounded-xl border border-white/5 cursor-pointer text-white/70 focus:outline-none focus:border-brand-red"
            >
              <option value="All">All Cities</option>
              {uniqueCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Board */}
            <select
              value={filterBoard}
              onChange={(e) => {
                setFilterBoard(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-[#0f0f10] text-xs font-semibold rounded-xl border border-white/5 cursor-pointer text-white/70 focus:outline-none focus:border-brand-red"
            >
              <option value="All">All Boards</option>
              {BOARDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            {/* Type */}
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 bg-[#0f0f10] text-xs font-semibold rounded-xl border border-white/5 cursor-pointer text-white/70 focus:outline-none focus:border-brand-red"
            >
              <option value="All">All Types</option>
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Schools List Table */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-brand-red animate-spin" />
        </div>
      ) : filteredSchools.length === 0 ? (
        <div className="bg-[#151515] border border-white/5 rounded-3xl p-12 text-center text-white/40">
          <p className="text-sm">No schools found matching filters.</p>
        </div>
      ) : (
        <div className="bg-[#151515] border border-white/5 rounded-3xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/2 text-[10px] uppercase font-mono tracking-wider text-white/40">
                  <th className="px-6 py-4">Campus Name</th>
                  <th className="px-6 py-4">Code</th>
                  <th className="px-6 py-4">City</th>
                  <th className="px-6 py-4">Board</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {paginatedSchools.map((sch) => (
                  <tr key={sch.id} className="hover:bg-white/1 transition-colors text-xs font-medium">
                    <td className="px-6 py-4">
                      <div className="font-heading font-black uppercase text-white tracking-wide">
                        {sch.schoolName}
                      </div>
                      <div className="text-[10px] text-white/40 mt-1">{sch.shortName}</div>
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-brand-yellow">
                      {sch.schoolCode}
                    </td>
                    <td className="px-6 py-4 text-white/60">{sch.city}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px]">
                        {sch.board}
                      </span>
                    </td>
                    <td className="px-6 py-4 uppercase font-mono text-[10px] text-white/50">
                      {sch.type.replace(/_/g, " ")}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => router.push(`/admin/schools/edit/${slugify(sch.shortName)}`)}
                        className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all cursor-pointer inline-flex"
                        title="Edit Campus"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(sch)}
                        className="p-2 bg-brand-red/10 hover:bg-brand-red text-white rounded-xl transition-all cursor-pointer inline-flex"
                        title="Delete Campus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center px-6 py-4 border-t border-white/5 bg-white/1">
              <span className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                Page {currentPage} of {totalPages} ({filteredSchools.length} Campuses)
              </span>
              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((c) => c - 1)}
                  className="px-3 py-1.5 bg-[#0f0f10] border border-white/5 rounded-lg text-xs hover:border-brand-red transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  Prev
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((c) => c + 1)}
                  className="px-3 py-1.5 bg-[#0f0f10] border border-white/5 rounded-lg text-xs hover:border-brand-red transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CRUD Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs overflow-y-auto">
          <div className="bg-[#151515] border border-white/10 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 space-y-6 relative">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h2 className="text-base font-heading font-black uppercase tracking-wider text-white">
                {editingSchool ? `Edit School Profile: ${shortName}` : "Register New School Campus"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-white/55 hover:text-white rounded-full bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Notifications */}
            {formError && (
              <div className="p-4 bg-brand-red/10 border border-brand-red/35 rounded-2xl text-xs text-brand-red flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}
            {formSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/35 rounded-2xl text-xs text-emerald-400 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>{formSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8 text-xs font-semibold text-white/80">
              {/* 1. Core Profile Details */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2">
                  1. Core Campus Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Code */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      School Code <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={schoolCode}
                      disabled={!!editingSchool}
                      onChange={(e) => setSchoolCode(e.target.value)}
                      placeholder="e.g. ABSM-ADYAR"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all disabled:opacity-50"
                    />
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      Full School Name <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g. ACHARIYA BALA SIKSHA MANDIR"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>

                  {/* Short Name */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      Short Name <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={shortName}
                      onChange={(e) => setShortName(e.target.value)}
                      placeholder="e.g. ABSM Adyar"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>

                  {/* Board */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      Education Board <span className="text-brand-red">*</span>
                    </label>
                    <select
                      value={board}
                      onChange={(e) => setBoard(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red cursor-pointer"
                    >
                      {BOARDS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Board Affiliation body */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      Affiliation Body (Optional)
                    </label>
                    <input
                      type="text"
                      value={boardAffiliation}
                      onChange={(e) => setBoardAffiliation(e.target.value)}
                      placeholder="e.g. CBSE Council"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>

                  {/* Affiliation Number */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      Affiliation Number (Optional)
                    </label>
                    <input
                      type="text"
                      value={affiliationNumber}
                      onChange={(e) => setAffiliationNumber(e.target.value)}
                      placeholder="e.g. 1930123"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>

                  {/* Established Year */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      Established Year (Optional)
                    </label>
                    <input
                      type="text"
                      value={establishedYear}
                      onChange={(e) => setEstablishedYear(e.target.value)}
                      placeholder="e.g. 1998"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>

                  {/* Category Type */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      School Category <span className="text-brand-red">*</span>
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red cursor-pointer"
                    >
                      {TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t.replace(/_/g, " ")}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Campus Type */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      Campus Locality
                    </label>
                    <select
                      value={campusType}
                      onChange={(e) => setCampusType(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red cursor-pointer"
                    >
                      {CAMPUS_TYPES.map((ct) => (
                        <option key={ct} value={ct}>
                          {ct}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      City <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Adyar"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>

                  {/* District */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      District <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder="e.g. Chennai"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>

                  {/* State */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50">
                      State <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="e.g. Tamil Nadu"
                      className="w-full px-4 py-3 bg-[#0f0f10] text-white rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Address & GPS Location */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  2. Address & Physical Location Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Address Fields */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Postal Address
                    </h4>
                    <div className="space-y-2">
                      <label className="block text-[10px] text-white/50">
                        Line 1 (Street) <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={addrLine1}
                        onChange={(e) => setAddrLine1(e.target.value)}
                        placeholder="Street Name, Area"
                        className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] text-white/50">Line 2 (Building/Floor)</label>
                      <input
                        type="text"
                        value={addrLine2}
                        onChange={(e) => setAddrLine2(e.target.value)}
                        placeholder="Suite, Apt or Sector (Optional)"
                        className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50">Landmark</label>
                        <input
                          type="text"
                          value={addrLandmark}
                          onChange={(e) => setAddrLandmark(e.target.value)}
                          placeholder="Near Central Park"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50">
                          Pincode <span className="text-brand-red">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={addrPincode}
                          onChange={(e) => setAddrPincode(e.target.value)}
                          placeholder="e.g. 600020"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* GPS Fields */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      GPS Map Coordinate Details (Optional)
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50">Latitude</label>
                        <input
                          type="text"
                          value={gpsLat}
                          onChange={(e) => setGpsLat(e.target.value)}
                          placeholder="12.9806"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50">Longitude</label>
                        <input
                          type="text"
                          value={gpsLng}
                          onChange={(e) => setGpsLng(e.target.value)}
                          placeholder="80.2512"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] text-white/50">Google Maps URL</label>
                      <input
                        type="text"
                        value={gpsMapsUrl}
                        onChange={(e) => setGpsMapsUrl(e.target.value)}
                        placeholder="https://maps.google.com/?q=..."
                        className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Contacts & Emails */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  3. Campus Directory Contacts & Communication
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Contacts */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Phone Contacts
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50 font-bold">
                          Office Phone <span className="text-brand-red">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={cntOffice}
                          onChange={(e) => setCntOffice(e.target.value)}
                          placeholder="e.g. +91 94882 06009"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50 font-bold">
                          Admissions Cell <span className="text-brand-red">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={cntAdmission}
                          onChange={(e) => setCntAdmission(e.target.value)}
                          placeholder="e.g. +91 94882 06009"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50">WhatsApp (Optional)</label>
                        <input
                          type="text"
                          value={cntWhatsapp}
                          onChange={(e) => setCntWhatsapp(e.target.value)}
                          placeholder="WhatsApp link or phone"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50">Emergency Contact</label>
                        <input
                          type="text"
                          value={cntEmergency}
                          onChange={(e) => setCntEmergency(e.target.value)}
                          placeholder="Emergency Line"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Emails */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Email Inboxes
                    </h4>
                    <div className="space-y-2">
                      <label className="block text-[10px] text-white/50 font-bold">
                        General Email <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={emlGeneral}
                        onChange={(e) => setEmlGeneral(e.target.value)}
                        placeholder="office@achariya.org"
                        className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50 font-bold">
                          Admissions <span className="text-brand-red">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={emlAdmissions}
                          onChange={(e) => setEmlAdmissions(e.target.value)}
                          placeholder="admissions@achariya.org"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50">Principal (Optional)</label>
                        <input
                          type="email"
                          value={emlPrincipal}
                          onChange={(e) => setEmlPrincipal(e.target.value)}
                          placeholder="principal@achariya.org"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Principal & Digital Presence */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  4. Campus Leadership & Digital Assets
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Principal Details */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Principal Bio
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50 font-bold">
                          Principal Name <span className="text-brand-red">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={prName}
                          onChange={(e) => setPrName(e.target.value)}
                          placeholder="e.g. Mrs. Devi"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50 font-bold">
                          Contact Mobile <span className="text-brand-red">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={prMobile}
                          onChange={(e) => setPrMobile(e.target.value)}
                          placeholder="Phone number"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50 font-bold">
                          Principal Email <span className="text-brand-red">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={prEmail}
                          onChange={(e) => setPrEmail(e.target.value)}
                          placeholder="principal@achariya.org"
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] text-white/50">Image Profile URL</label>
                        <input
                          type="text"
                          value={prImage}
                          onChange={(e) => setPrImage(e.target.value)}
                          placeholder="https://images.unsplash.com/..."
                          className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Web Presence & Socials */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Social Handles & Website Links
                    </h4>
                    <div className="space-y-2">
                      <label className="block text-[10px] text-white/50 font-bold">
                        School Website URL <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://www.achariya.org/"
                        className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <label className="text-[9px] text-white/40">Instagram</label>
                        <input
                          type="text"
                          value={scInstagram}
                          onChange={(e) => setScInstagram(e.target.value)}
                          placeholder="Insta Link"
                          className="w-full px-2.5 py-2 bg-[#151515] text-white rounded-lg border border-white/5 text-[10px] focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] text-white/40">Facebook</label>
                        <input
                          type="text"
                          value={scFacebook}
                          onChange={(e) => setScFacebook(e.target.value)}
                          placeholder="FB Link"
                          className="w-full px-2.5 py-2 bg-[#151515] text-white rounded-lg border border-white/5 text-[10px] focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] text-white/40">YouTube</label>
                        <input
                          type="text"
                          value={scYoutube}
                          onChange={(e) => setScYoutube(e.target.value)}
                          placeholder="Channel"
                          className="w-full px-2.5 py-2 bg-[#151515] text-white rounded-lg border border-white/5 text-[10px] focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[9px] text-white/40">LinkedIn</label>
                        <input
                          type="text"
                          value={scLinkedin}
                          onChange={(e) => setScLinkedin(e.target.value)}
                          placeholder="LinkedIn URL"
                          className="w-full px-2.5 py-2.5 bg-[#151515] text-white rounded-lg border border-white/5 text-[10px] focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] text-white/40">Twitter / X</label>
                        <input
                          type="text"
                          value={scTwitter}
                          onChange={(e) => setScTwitter(e.target.value)}
                          placeholder="Twitter URL"
                          className="w-full px-2.5 py-2.5 bg-[#151515] text-white rounded-lg border border-white/5 text-[10px] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5. Dynamic Image Galleries */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2">
                  <Globe className="w-4 h-4 inline mr-2" />
                  5. Media Galleries (Image URLs Pool)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Carousel Images */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Carousel Images ({carouselImages.length})
                    </h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2 divide-y divide-white/5">
                      {carouselImages.map((img, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 text-[10px]">
                          <span className="truncate max-w-[200px]">{img}</span>
                          <button
                            type="button"
                            onClick={() => setCarouselImages((prev) => prev.filter((_, i) => i !== idx))}
                            className="text-brand-red hover:text-white cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newCarouselUrl}
                        onChange={(e) => setNewCarouselUrl(e.target.value)}
                        placeholder="Add carousel URL"
                        className="flex-1 px-3 py-2 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newCarouselUrl.trim()) {
                            setCarouselImages((prev) => [...prev, newCarouselUrl.trim()]);
                            setNewCarouselUrl("");
                          }
                        }}
                        className="p-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Student Images */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Student Activities ({studentImages.length})
                    </h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2 divide-y divide-white/5">
                      {studentImages.map((img, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 text-[10px]">
                          <span className="truncate max-w-[200px]">{img}</span>
                          <button
                            type="button"
                            onClick={() => setStudentImages((prev) => prev.filter((_, i) => i !== idx))}
                            className="text-brand-red hover:text-white cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newStudentUrl}
                        onChange={(e) => setNewStudentUrl(e.target.value)}
                        placeholder="Add student image URL"
                        className="flex-1 px-3 py-2 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newStudentUrl.trim()) {
                            setStudentImages((prev) => [...prev, newStudentUrl.trim()]);
                            setNewStudentUrl("");
                          }
                        }}
                        className="p-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Infrastructure Images */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Infra & Campus Photos ({infraImages.length})
                    </h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2 divide-y divide-white/5">
                      {infraImages.map((img, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 text-[10px]">
                          <span className="truncate max-w-[200px]">{img}</span>
                          <button
                            type="button"
                            onClick={() => setInfraImages((prev) => prev.filter((_, i) => i !== idx))}
                            className="text-brand-red hover:text-white cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newInfraUrl}
                        onChange={(e) => setNewInfraUrl(e.target.value)}
                        placeholder="Add infra photo URL"
                        className="flex-1 px-3 py-2 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newInfraUrl.trim()) {
                            setInfraImages((prev) => [...prev, newInfraUrl.trim()]);
                            setNewInfraUrl("");
                          }
                        }}
                        className="p-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 6. Academic Stages & Offering */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold border-b border-white/5 pb-2">
                  6. School Grades & Admission Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Stages */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Stages Of Schooling
                    </h4>
                    <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                      {stagesOfSchooling.map((stg, i) => (
                        <span key={i} className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg text-[9px] flex items-center gap-1.5">
                          {stg}
                          <button
                            type="button"
                            onClick={() => setStagesOfSchooling((prev) => prev.filter((_, idx) => idx !== i))}
                            className="text-brand-red font-bold"
                          >
                            x
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newStageInput}
                        onChange={(e) => setNewStageInput(e.target.value)}
                        placeholder="e.g. PRIMARY"
                        className="flex-1 px-3 py-2 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none text-[10px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newStageInput.trim()) {
                            setStagesOfSchooling((prev) => [...prev, newStageInput.trim().toUpperCase()]);
                            setNewStageInput("");
                          }
                        }}
                        className="p-2 bg-white/5 rounded-xl border"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Classes */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Classes Offered
                    </h4>
                    <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                      {classesOffered.map((cls, i) => (
                        <span key={i} className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg text-[9px] flex items-center gap-1.5">
                          {cls}
                          <button
                            type="button"
                            onClick={() => setClassesOffered((prev) => prev.filter((_, idx) => idx !== i))}
                            className="text-brand-red font-bold"
                          >
                            x
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newClassInput}
                        onChange={(e) => setNewClassInput(e.target.value)}
                        placeholder="e.g. CLASS 1"
                        className="flex-1 px-3 py-2 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none text-[10px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newClassInput.trim()) {
                            setClassesOffered((prev) => [...prev, newClassInput.trim()]);
                            setNewClassInput("");
                          }
                        }}
                        className="p-2 bg-white/5 rounded-xl border"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* General Fields */}
                  <div className="bg-[#0f0f10] p-4 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-white/40">
                      Grades & Disclosure Documentation
                    </h4>
                    <div className="space-y-2">
                      <label className="block text-[10px] text-white/50">Upto Grade</label>
                      <input
                        type="text"
                        value={uptoGrade}
                        onChange={(e) => setUptoGrade(e.target.value)}
                        placeholder="e.g. CLASS 12"
                        className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none text-[10px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] text-white/50">Mandatory Disclosure Link</label>
                      <input
                        type="text"
                        value={mandatoryDisclosureDriveLink}
                        onChange={(e) => setMandatoryDisclosureDriveLink(e.target.value)}
                        placeholder="Google Drive PDF URL link"
                        className="w-full px-3 py-2.5 bg-[#151515] text-white rounded-xl border border-white/5 focus:outline-none text-[10px]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="border-t border-white/5 pt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white rounded-2xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer"
                >
                  {editingSchool ? "Save Changes" : "Register Campus"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="bg-[#151515] border border-white/10 rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl">
            <h3 className="font-heading font-black text-sm uppercase tracking-wider text-white border-b border-white/5 pb-3">
              Confirm Delete Campus
            </h3>
            <p className="text-xs text-white/70 leading-relaxed">
              Are you sure you want to permanently delete the school campus{" "}
              <strong className="text-white">"{deleteTarget.schoolName} ({deleteTarget.shortName})"</strong>? This action will remove it from listings.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleteLoading}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs uppercase tracking-wider font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                className="px-4 py-2 bg-brand-red text-white hover:bg-brand-red-dark rounded-xl text-xs uppercase tracking-wider font-bold cursor-pointer flex items-center gap-2"
              >
                {deleteLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
