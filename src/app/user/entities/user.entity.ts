export class User {
  $id!: string;
  $createdAt!: string;
  email!: string;
  fullName?: string;
  fName?: string;
  lName?: string;
  subscription?: boolean;
  username?: string;
  imageURL?: string;
  API_KEY?: string;
  notif?: boolean;
  pushToken?: string;
  weatherAlert?: boolean;
  messageAlert?: boolean;
  marketAlert?: boolean;
}
