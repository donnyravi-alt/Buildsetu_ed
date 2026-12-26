import type { AuthenticatedUser } from "../types/auth";
import type {
  ProfileSaveResult,
  ProfileSnapshot,
  StudentProfileData,
} from "../types/profile";

/**
 * Approved backend contract from docs/architecture/api-contracts.md:
 * - GET /api/v1/auth/me (initial identity)
 * - PUT /api/v1/profile (student_profiles update)
 */
export const PROFILE_API_CONTRACT = "PUT /api/v1/profile";
export const IS_PROFILE_BACKEND_CONNECTED = false;

export function buildInitialProfileData(
  user: AuthenticatedUser | null
): StudentProfileData {
  return {
    fullName: user?.fullName ?? "",
    email: user?.email ?? "",
    emailVerified: user?.emailVerified ?? false,
    phone: "",
    location: "",
    avatarUrl: "",
    bio: "",
    institution: "",
    degree: "",
    branch: "",
    graduationYear: "",
    currentAcademicYear: "",
    careerInterests: "",
    areasOfInterest: "",
    preferredDomains: [],
    portfolioUrl: "",
    githubUrl: "",
    linkedinUrl: "",
  };
}

export function getInitialProfileSnapshot(
  user: AuthenticatedUser | null
): ProfileSnapshot {
  if (!user) {
    return {
      status: "ready",
      profile: buildInitialProfileData(null),
      completionLabel: null,
    };
  }
  return {
    status: "ready",
    profile: buildInitialProfileData(user),
    completionLabel: null,
  };
}

export function validateProfileForm(
  data: StudentProfileData
): Partial<Record<keyof StudentProfileData, string>> {
  const errors: Partial<Record<keyof StudentProfileData, string>> = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  if (data.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(data.phone.trim())) {
    errors.phone = "Enter a valid phone number (7–20 digits/symbols) or leave blank.";
  }

  if (data.graduationYear.trim()) {
    const year = Number(data.graduationYear.trim());
    if (!Number.isInteger(year) || year < 2000 || year > 2035) {
      errors.graduationYear = "Graduation year must be a 4-digit year between 2000 and 2035.";
    }
  }

  const validateHttpUrl = (field: "portfolioUrl" | "githubUrl" | "linkedinUrl" | "avatarUrl", label: string) => {
    const raw = data[field].trim();
    if (!raw) return;
    try {
      const parsed = new URL(raw);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        errors[field] = `${label} must start with https:// or http://.`;
      }
    } catch {
      errors[field] = `Enter a valid ${label} starting with https://.`;
    }
  };

  validateHttpUrl("avatarUrl", "Avatar image URL");
  validateHttpUrl("portfolioUrl", "Portfolio URL");
  validateHttpUrl("githubUrl", "GitHub URL");
  validateHttpUrl("linkedinUrl", "LinkedIn URL");

  return errors;
}

/**
 * Contract boundary for saving student profile updates via PUT /api/v1/profile.
 * Fails honestly with `unavailable` when backend persistence is disconnected;
 * never writes fake persistence to browser storage.
 */
export async function saveStudentProfile(
  _data: StudentProfileData
): Promise<ProfileSaveResult> {
  void _data;
  return {
    status: "unavailable",
    message: `Profile changes cannot be saved permanently yet because ${PROFILE_API_CONTRACT} is not connected in this environment. Preview edits exist only in memory for this session.`,
  };
}
