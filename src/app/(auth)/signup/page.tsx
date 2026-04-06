"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Upload, User, Calendar, Briefcase, 
  Eye, EyeOff, Phone, Mail, ChevronDown, Check,
  Globe, X, ChevronRight
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface SubDepartment {
  id: string;
  name: string;
}

interface Department {
  id: string;
  name: string;
  description?: string;
  children: SubDepartment[];
}

interface ApiSubDepartment {
  id: number;
  name: string;
}

interface ApiDepartment {
  id: number;
  name: string;
  subDepartments: ApiSubDepartment[];
}

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [departments, setDepartments] = useState<Department[]>([]);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [departmentSearch, setDepartmentSearch] = useState("");
  const [expandedDepartments, setExpandedDepartments] = useState<Set<string>>(new Set());
  const [isFirstUser, setIsFirstUser] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    maritalStatus: "",
    phone: "",
    dateOfBirth: "",
    departmentIds: [] as string[],
    profileImage: "",
  });

  // Fetch departments on component mount
  useEffect(() => {
    const checkFirstUser = async () => {
      try {
        const res = await fetch('/api/auth/check-first-user');
        const data = await res.json();
        setIsFirstUser(data.isFirstUser);
      } catch (err) {
        console.error("Failed to check first user:", err);
      }
    };

    const fetchDepartments = async () => {
      try {
        const response = await fetch('/api/departments');
        const data = await response.json();
        
        // Map backend structure (subDepartments) to frontend structure (children)
        // and normalize IDs to strings
        const normalizedData = (data.departments || []).map((dept: ApiDepartment) => ({
          ...dept,
          id: String(dept.id),
          children: (dept.subDepartments || []).map((child: ApiSubDepartment) => ({
            ...child,
            id: String(child.id),
          })),
        }));
        setDepartments(normalizedData);
      } catch (err) {
        console.error("Failed to fetch departments:", err);
      }
    };
    checkFirstUser();
    fetchDepartments();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name || e.target.id]: e.target.value,
    });
    if (error) setError("");
  };

  const toggleDepartmentExpand = (deptId: string) => {
    const newExpanded = new Set(expandedDepartments);
    if (newExpanded.has(deptId)) {
      newExpanded.delete(deptId);
    } else {
      newExpanded.add(deptId);
    }
    setExpandedDepartments(newExpanded);
  };

  const handleSubdepartmentToggle = (subDeptId: string) => {
    setFormData((prev) => ({
      ...prev,
      departmentIds: prev.departmentIds.includes(subDeptId)
        ? prev.departmentIds.filter((dId) => dId !== subDeptId)
        : [...prev.departmentIds, subDeptId],
    }));
  };

  const getFilteredDepartments = () => {
    if (!departmentSearch.trim()) return departments;

    const searchTerm = departmentSearch.toLowerCase();
    return departments
      .map((dept) => {
        const matchesParent = dept.name.toLowerCase().includes(searchTerm);
        const filteredChildren = dept.children?.filter((sub) =>
          sub.name.toLowerCase().includes(searchTerm)
        );
        
        if (matchesParent) {
          return dept;
        }
        
        if (filteredChildren && filteredChildren.length > 0) {
          return {
            ...dept,
            children: filteredChildren,
          };
        }
        
        return null;
      })
      .filter((dept): dept is Department => dept !== null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("Profile picture must be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfilePreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    setIsUploading(true);
    setError("");

    try {
      const authResponse = await fetch('/api/imagekit-auth');
      if (!authResponse.ok) throw new Error("Failed to get upload authorization");
      
      const { signature, token, expire } = await authResponse.json();

      const uploadData = new FormData();
      uploadData.append("file", file);
      uploadData.append("fileName", `profile-${Date.now()}`);
      uploadData.append("publicKey", "public_jSBHpXNxX75UyejAsHFH02pGASA=");
      uploadData.append("signature", signature);
      uploadData.append("expire", expire.toString());
      uploadData.append("token", token);
      uploadData.append("folder", "/user_profiles");

      const response = await fetch(`https://upload.imagekit.io/api/v1/files/upload`, {
        method: "POST",
        body: uploadData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Upload failed");
      }

      const data = await response.json();
      setUploadedImageUrl(data.url);
      setFormData(prev => ({ ...prev, profileImage: data.url }));
    } catch (error) {
      console.error("Image upload error:", error);
      setError("Image upload failed. You can proceed without a picture.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      window.scrollTo(0, 0);
      return;
    }

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }
      
      // Redirect to login on success
      router.push('/login?registered=true');
    } catch (err: unknown) {
      console.error("Registration error:", err);
      const message = err instanceof Error ? err.message : "Registration failed. Please try again.";
      setError(message);
      window.scrollTo(0, 0);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8 font-outfit">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block group">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="p-1 rounded-xl group-hover:scale-110 transition-transform">
                <Image 
                  src="/logo.png" 
                  alt="Harvesters Logo" 
                  width={64} 
                  height={64} 
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h1 className="text-4xl font-black text-blue-600 tracking-tight">
                HARVESTERS
              </h1>
            </div>
          </Link>
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
            {isFirstUser ? 'Initial Setup: System Admin' : 'Join the Family'}
          </h2>
          <p className="mt-2 text-gray-600 font-medium">
            {isFirstUser 
              ? 'Complete this form to set up the primary administrative account' 
              : 'Create your account to get started with our global community'}
          </p>
        </div>

        {/* Registration Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 overflow-hidden relative"
        >
          {/* Subtle accent line */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-blue-600" />

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-600"
            >
              <div className="bg-red-100 p-1 rounded-full">
                <X className="w-4 h-4" />
              </div>
              <p className="text-sm font-semibold">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleRegister} className="space-y-8">
            {/* Profile Picture Upload */}
            <div className="flex flex-col items-center">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full bg-gray-50 border-4 border-gray-100 overflow-hidden flex items-center justify-center relative transition-all group-hover:border-[#f79816]/50">
                  {profilePreview ? (
                    <Image
                      src={profilePreview}
                      alt="Profile preview"
                      width={128}
                      height={128}
                      className={cn(
                        "w-full h-full object-cover transition-opacity duration-300",
                        isUploading ? "opacity-50" : "opacity-100"
                      )}
                    />
                  ) : (
                    <User className="w-16 h-16 text-gray-300" />
                  )}

                  {/* Loading Overlay */}
                  <AnimatePresence>
                    {isUploading && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 backdrop-blur-[2px]"
                      >
                        <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                        <span className="text-[10px] text-white font-bold mt-2 uppercase tracking-widest">Uploading</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Success indicator */}
                  {!isUploading && uploadedImageUrl && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute bottom-2 right-2 bg-emerald-500 rounded-full p-1.5 shadow-lg"
                    >
                      <Check className="h-4 w-4 text-white font-bold" />
                    </motion.div>
                  )}
                </div>
                <label
                  htmlFor="profileImage"
                  className="absolute bottom-0 right-0 bg-blue-600 text-white p-2.5 rounded-full cursor-pointer hover:bg-blue-700 transition-all shadow-xl hover:scale-110 active:scale-95"
                >
                  <Upload className="w-5 h-5" />
                  <input
                    type="file"
                    id="profileImage"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="mt-3 text-xs font-bold text-gray-400 uppercase tracking-widest">
                Profile Picture (optional)
              </p>
            </div>

            {/* Personal Information */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-2 border-b border-gray-50">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                  Personal Information
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="firstName" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    First Name <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 outline-none transition-all placeholder:text-gray-300"
                    placeholder="Enter your first name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="lastName" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Last Name <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all placeholder:text-gray-300"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="username" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Username <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all placeholder:text-gray-300"
                    placeholder="Choose a screen name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="dateOfBirth" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Date of Birth <span className="text-blue-600">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    <input
                      id="dateOfBirth"
                      name="dateOfBirth"
                      type="date"
                      required
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="gender" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Gender <span className="text-blue-600">*</span>
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select gender...</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Prefer not to say</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="maritalStatus" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Marital Status <span className="text-blue-600">*</span>
                  </label>
                  <select
                    id="maritalStatus"
                    name="maritalStatus"
                    required
                    value={formData.maritalStatus}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select status...</option>
                    <option value="SINGLE">Single</option>
                    <option value="MARRIED">Married</option>
                    <option value="DIVORCED">Divorced</option>
                    <option value="WIDOWED">Widowed</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-2 border-b border-gray-50">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                  Contact Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Phone Number <span className="text-blue-600">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required 
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all placeholder:text-gray-300"
                      placeholder="+234 800 000 0000"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Email Address <span className="text-blue-600">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all placeholder:text-gray-300"
                      placeholder="john.doe@example.com"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Church Information */}
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-50 rounded-lg">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                    Departments
                  </h3>
                </div>
                <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Select your teams</span>
              </div>

              <div className="space-y-4">
                <div className="relative flex flex-col gap-4">
                  {/* Search Input */}
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    <input
                      id="departmentSearch"
                      type="text"
                      placeholder="Search departments & sub-departments..."
                      value={departmentSearch}
                      onChange={(e) => setDepartmentSearch(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all placeholder:text-gray-300 font-medium"
                    />
                  </div>

                  {/* Selected Departments Pills */}
                  <AnimatePresence>
                    {formData.departmentIds.length > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-wrap gap-2 py-2"
                      >
                        {formData.departmentIds.map((subId) => {
                          let foundSub: SubDepartment | null = null;
                          let foundParent: Department | null = null;
                          
                          for (const dept of departments) {
                            const sub = dept.children.find(c => c.id === subId);
                            if (sub) {
                              foundSub = sub;
                              foundParent = dept;
                              break;
                            }
                          }
                          
                          if (!foundSub) return null;
                          
                          return (
                            <motion.span
                              key={subId}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              className="inline-flex items-center gap-2 bg-blue-600/10 text-blue-600 border border-blue-600/20 px-3 py-1.5 rounded-full text-xs font-bold"
                            >
                              <span className="opacity-50">{foundParent?.name}:</span> {foundSub?.name}
                              <button
                                type="button"
                                onClick={() => handleSubdepartmentToggle(subId)}
                                className="hover:bg-blue-600 hover:text-white rounded-full p-0.5 transition-colors"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </motion.span>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Department List - Staircase / Indented Style */}
                  <div className="rounded-2xl border border-gray-100 overflow-hidden bg-gray-50/50">
                    <div className="max-h-[400px] overflow-y-auto divide-y divide-gray-50">
                      {getFilteredDepartments().length > 0 ? (
                        getFilteredDepartments().map((dept) => (
                          <div key={dept.id} className="group/dept">
                            {/* Department Header */}
                            <button
                              type="button"
                              onClick={() => toggleDepartmentExpand(dept.id)}
                              className="w-full px-5 py-4 hover:bg-white flex items-center justify-between text-left transition-all"
                            >
                              <div className="flex items-center gap-3">
                                <div className={cn(
                                  "w-2 h-2 rounded-full bg-blue-600 transition-all",
                                  expandedDepartments.has(dept.id) ? "scale-100" : "scale-0"
                                )} />
                                <span className={cn(
                                  "font-bold text-sm transition-colors",
                                  expandedDepartments.has(dept.id) ? "text-blue-600" : "text-gray-700"
                                )}>
                                  {dept.name}
                                </span>
                              </div>
                              <ChevronDown className={cn(
                                "w-4 h-4 text-gray-400 transition-transform duration-300",
                                expandedDepartments.has(dept.id) && "rotate-180"
                              )} />
                            </button>

                            {/* Subdepartments - Staircase Indentation */}
                            <AnimatePresence>
                              {expandedDepartments.has(dept.id) && (
                                <motion.div 
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden bg-white/50"
                                >
                                  <div className="pl-8 pr-5 py-2 space-y-1 border-l-2 border-blue-600/10 ml-6 my-1">
                                    {dept.children.map((sub) => (
                                      <label
                                        key={sub.id}
                                        className={cn(
                                          "flex items-center gap-3 py-2.5 px-3 cursor-pointer rounded-xl transition-all hover:translate-x-1",
                                          formData.departmentIds.includes(sub.id) 
                                            ? "bg-blue-600/5 text-blue-600" 
                                            : "hover:bg-gray-100 text-gray-600"
                                        )}
                                      >
                                        <div className="relative flex items-center">
                                          <input
                                            type="checkbox"
                                            checked={formData.departmentIds.includes(sub.id)}
                                            onChange={() => handleSubdepartmentToggle(sub.id)}
                                            className="peer sr-only"
                                          />
                                          <div className="w-5 h-5 border-2 rounded-md border-gray-200 peer-checked:border-blue-600 peer-checked:bg-blue-600 transition-all flex items-center justify-center">
                                            <Check className={cn(
                                              "w-3.5 h-3.5 text-white stroke-[4]",
                                              formData.departmentIds.includes(sub.id) ? "scale-100" : "scale-0"
                                            )} />
                                          </div>
                                        </div>
                                        <span className="text-sm font-semibold">{sub.name}</span>
                                      </label>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))
                      ) : (
                        <div className="px-5 py-10 text-center space-y-2">
                          <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Briefcase className="w-6 h-6 text-gray-300" />
                          </div>
                          <p className="text-sm font-bold text-gray-500">No departments match your search</p>
                          <p className="text-xs text-gray-400">Try searching for a different team or category</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-2 border-b border-gray-50">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <Globe className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                  Security
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="password" title="Minimum 6 characters" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Password <span className="text-blue-600">*</span>
                  </label>
                  <div className="relative group/pass">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all pr-12 font-medium"
                      placeholder="••••••••"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-blue-600 transition-colors p-1"
                    >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="confirmPassword" className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">
                    Confirm <span className="text-blue-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={cn(
                        "w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-[#f79816]/10 focus:border-[#f79816] outline-none transition-all pr-12 font-medium",
                        formData.confirmPassword && formData.password !== formData.confirmPassword && "border-red-200 bg-red-50 focus:ring-red-500/10 focus:border-red-500 shadow-inner"
                      )}
                      placeholder="••••••••"
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-blue-600 transition-colors p-1"
                    >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>
              <p className="mt-1 text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] text-center">
                At least 6 characters including letters and numbers
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={loading || isUploading}
                className="group relative w-full overflow-hidden bg-blue-600 text-white py-5 px-6 rounded-2xl font-bold text-xl hover:bg-blue-700 shadow-2xl shadow-blue-600/30 disabled:opacity-70 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
              >
                {/* Glossy background effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <span className="relative flex items-center justify-center gap-3">
                  {loading ? (
                    <>
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating your legacy...
                    </>
                  ) : isUploading ? (
                    <>
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing portrait...
                    </>
                  ) : (
                    <>
                      {isFirstUser ? 'Initialize System' : 'Create Account'}
                      <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>

          {/* Sign In Link */}
          <div className="mt-12 text-center">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
              Already a member?
            </p>
            <Link 
              href="/login" 
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl border-2 border-gray-100 text-gray-600 font-bold hover:bg-gray-50 hover:border-blue-600 hover:text-blue-600 transition-all"
            >
              Sign back into your account
            </Link>
          </div>
        </motion.div>
        
        {/* Footer info */}
        <div className="mt-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-[1px] w-8 bg-gray-200" />
            <Globe className="w-4 h-4 text-gray-300" />
            <div className="h-[1px] w-8 bg-gray-200" />
          </div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
            The Harvesters Church &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
