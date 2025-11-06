export type LoginField = {
  key: string;
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
};

export type CreateLoginFieldsArgs = {
  fullName: string;
  setFullName: (text: string) => void;
  email: string;
  setEmail: (text: string) => void;
  password: string;
  setPassword: (text: string) => void;
};

export const createLoginFields = ({
  fullName,
  setFullName,
  email,
  setEmail,
  password,
  setPassword,
}: CreateLoginFieldsArgs): LoginField[] => [
  {
    key: 'fullName',
    label: 'Full Name',
    placeholder: 'Enter you full name',
    value: fullName,
    onChangeText: setFullName,
  },
  {
    key: 'email',
    label: 'Email',
    placeholder: 'Enter your email',
    value: email,
    onChangeText: setEmail,
  },
  {
    key: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    value: password,
    onChangeText: setPassword,
    secureTextEntry: true,
  },
];
