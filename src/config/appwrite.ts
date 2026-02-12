import { registerAs } from '@nestjs/config';

export const appwriteConfig = registerAs('appwrite', () => ({
  endpoint: process.env.APPWRITE_ENDPOINT,
  projectId: process.env.APPWRITE_PROJECT_ID,
  apiKey: process.env.APPWRITE_API_KEY,
  databaseId: process.env.APPWRITE_DATABASE_ID,
  collections: {
    user: process.env.APPWRITE_USER_COLLECTION_ID,
    chat: process.env.APPWRITE_CHAT_COLLECTION_ID,
    plot: process.env.APPWRITE_PLOT_COLLECTION_ID,
    products: process.env.APPWRITE_PROD_COLLECTION_ID,
    tree: process.env.APPWRITE_TREE_COLLECTION_ID,
    messages: process.env.APPWRITE_MESS_COLLECTION_ID,
    storage: process.env.APPWRITE_STOR_COLLECTION_ID,
    reports: process.env.APPWRITE_REPO_COLLECTION_ID,
    leaf: process.env.APPWRITE_LEAF_COLLECTION_ID,
    rate_feedback: process.env.APPWRITE_RATE_FEED_COLLECTION_ID,
    notif: process.env.APPWRITE_NOTIF_COLLECTION_ID,
    payment: process.env.APPWRITE_PAY_COLLECTION_ID,
    analytics: process.env.APPWRITE_ANALYTICS_COLLECTION_ID,
  },
  api_key: process.env.RUBBERTAPAI_API_KEY,
  weather_key: process.env.WEATHER_KEY,
  jwt_secret: process.env.JWT_SECRET,
  weather: process.env.WEATHER_ENDPOINT,
}));
