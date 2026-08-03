import { registerMember } from '../lib/firebase';

/**
 * Service handling Members API operations (/api/members)
 */
export const membersService = {
  async register(memberData: {
    fullName: string;
    email: string;
    phone: string;
    biNumber: string;
    nuit: string;
    province: string;
    licenseCategory: string;
    experienceYears: number;
    companyOrFreelance: string;
  }) {
    return await registerMember(memberData);
  },
};
