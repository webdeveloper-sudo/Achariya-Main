"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { allSchoolsData } from "@/data/allSchoolsData";
import { slugify } from "@/utils/slugify";
import Image from "next/image";
import twelveinteligence from "@/assets/images/achariya-logos/12 Intelligence Final Logo 02-01-2026.png";
import cbse from "@/assets/images/achariya-logos/no_1_cbse_logo.png";

export default function SelectSchool() {
  const router = useRouter();

  const [dynamicSchools, setDynamicSchools] = useState<any[]>(allSchoolsData);

  useEffect(() => {
    async function loadSchools() {
      try {
        const res = await fetch("/api/schools");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setDynamicSchools(json.data);
        }
      } catch (err) {
        // Fallback
      }
    }
    loadSchools();
  }, []);

  // State values for selection
  const [selectedBoard, setSelectedBoard] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedSchoolCode, setSelectedSchoolCode] = useState("");

  // 1. Unique Boards list from data
  const boards = useMemo(() => {
    const list = dynamicSchools.map((s) => s.board).filter(Boolean);
    return Array.from(new Set(list)).sort();
  }, [dynamicSchools]);

  // 2. States list filtered by selected Board
  const states = useMemo(() => {
    const filtered = dynamicSchools.filter((s) => {
      return !selectedBoard || s.board === selectedBoard;
    });
    const list = filtered.map((s) => s.state).filter(Boolean);
    return Array.from(new Set(list)).sort();
  }, [dynamicSchools, selectedBoard]);

  // 3. Districts list filtered by selected Board & State
  const districts = useMemo(() => {
    const filtered = dynamicSchools.filter((s) => {
      const matchBoard = !selectedBoard || s.board === selectedBoard;
      const matchState = !selectedState || s.state === selectedState;
      return matchBoard && matchState;
    });
    const list = filtered.map((s) => s.district).filter(Boolean);
    return Array.from(new Set(list)).sort();
  }, [dynamicSchools, selectedBoard, selectedState]);

  // 4. Schools list filtered by selected Board, State & District
  const schools = useMemo(() => {
    return dynamicSchools.filter((s) => {
      const matchBoard = !selectedBoard || s.board === selectedBoard;
      const matchState = !selectedState || s.state === selectedState;
      const matchDistrict =
        !selectedDistrict || s.district === selectedDistrict;
      return matchBoard && matchState && matchDistrict;
    });
  }, [dynamicSchools, selectedBoard, selectedState, selectedDistrict]);

  // Handle parent changes and reset child selections
  const handleBoardChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedBoard(e.target.value);
    setSelectedState("");
    setSelectedDistrict("");
    setSelectedSchoolCode("");
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedState(e.target.value);
    setSelectedDistrict("");
    setSelectedSchoolCode("");
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDistrict(e.target.value);
    setSelectedSchoolCode("");
  };

  const handleSchoolChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSchoolCode(e.target.value);
  };

  // Find the selected school object to get route params
  const selectedSchool = useMemo(() => {
    return dynamicSchools.find((s) => s.schoolCode === selectedSchoolCode);
  }, [dynamicSchools, selectedSchoolCode]);

  const handleFindSchool = () => {
    if (!selectedSchool) return;

    const stateSlug = slugify(selectedSchool.state);
    const districtSlug = slugify(selectedSchool.district);
    const schoolSlug = slugify(selectedSchool.shortName);

    // Navigate to /state/district/school(shortname)
    router.push(`/${stateSlug}/${districtSlug}/${schoolSlug}`);
  };

  return (
    <div className="border-b border-gray-200 bg-transparent">
      <div className="w-full  mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ">
          {/* Left Logo */}
          <div className="col-span-12 lg:col-span-2 flex justify-center lg:justify-center mb-4 lg:mb-0">
           <Image
              src={cbse}
              width={230}
              height={230}
              alt="NO.1 CBSE SCHOOL"
              className="object-contain hover:scale-105 transition-transform duration-350"
            />
          </div>

          {/* Middle Selectors Block */}
          <div className="col-span-12 lg:col-span-8 w-full  bg-white/95 dark:bg-brand-dark/90/90 backdrop-blur-md border border-brand-dark/10 dark:border-brand-dark/50 rounded-lg shadow-xl p-6 md:p-8">
            <h3 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-xl md:text-2xl uppercase mb-6 tracking-wide text-center lg:text-left">
              Find Your Nearest <span className="text-brand-red">Campuses</span>
            </h3>

            {/* Responsive search grid row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-end">
              {/* Select Board */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
                  Select Board
                </label>
                <div className="relative">
                  <select
                    value={selectedBoard}
                    onChange={handleBoardChange}
                    className="w-full px-4 py-3 bg-brand-dark/5 dark:bg-brand-dark/95 border border-gray-300 dark:border-brand-dark/50 rounded-lg text-brand-dark dark:text-brand-light/90 font-sans font-semibold text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all cursor-pointer shadow-sm hover:bg-brand-dark/10/55 dark:hover:bg-brand-dark/90/50"
                  >
                    <option value="">-- Select Board --</option>
                    {boards.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Select State */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
                  Select State
                </label>
                <div className="relative">
                  <select
                    value={selectedState}
                    onChange={handleStateChange}
                    className="w-full px-4 py-3 bg-brand-dark/5 dark:bg-brand-dark/95 border border-gray-300 dark:border-brand-dark/50 rounded-lg text-brand-dark dark:text-brand-light/90 font-sans font-semibold text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all cursor-pointer shadow-sm hover:bg-brand-dark/10/55 dark:hover:bg-brand-dark/90/50"
                  >
                    <option value="">-- Select State --</option>
                    {states.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Select District */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
                  Select District
                </label>
                <div className="relative">
                  <select
                    value={selectedDistrict}
                    onChange={handleDistrictChange}
                    disabled={!selectedState}
                    className="w-full px-4 py-3 bg-brand-dark/5 dark:bg-brand-dark/95 border border-gray-300 dark:border-brand-dark/50 rounded-lg text-brand-dark dark:text-brand-light/90 font-sans font-semibold text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm hover:bg-brand-dark/10/55 dark:hover:bg-brand-dark/90/50"
                  >
                    <option value="">-- Select District --</option>
                    {districts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Select School */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
                  Select School
                </label>
                <div className="relative">
                  <select
                    value={selectedSchoolCode}
                    onChange={handleSchoolChange}
                    disabled={!selectedDistrict}
                    className="w-full px-4 py-3 bg-brand-dark/5 dark:bg-brand-dark/95 border border-gray-300 dark:border-brand-dark/50 rounded-lg text-brand-dark dark:text-brand-light/90 font-sans font-semibold text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm hover:bg-brand-dark/10/55 dark:hover:bg-brand-dark/90/50"
                  >
                    <option value="">-- Select School --</option>
                    {schools.map((s) => (
                      <option key={s.schoolCode} value={s.schoolCode}>
                        {s.shortName}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Find School Button */}
              <div className="w-full">
                <button
                  onClick={handleFindSchool}
                  disabled={!selectedSchoolCode}
                  className="w-full py-3 px-6 bg-brand-red hover:bg-brand-red-dark disabled:bg-brand-dark/20 dark:disabled:bg-brand-dark/85 disabled:text-brand-dark/40 disabled:cursor-not-allowed text-white font-sans font-bold text-sm uppercase tracking-wider rounded-lg transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Find</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right Logo */}
          <div className="col-span-12 lg:col-span-2 flex justify-center lg:justify-center mt-4 lg:mt-0">
            <Image
              src={cbse}
              width={230}
              height={230}
              alt="NO.1 CBSE SCHOOL"
              className="object-contain hover:scale-105 transition-transform duration-350"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
