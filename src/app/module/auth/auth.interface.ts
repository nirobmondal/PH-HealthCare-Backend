export interface IRegisterPatientData {
  name: string;
  email: string;
  password: string;
}

export interface ILoginPatientData {
  email: string;
  password: string;
}

export interface IChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}
