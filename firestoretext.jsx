import { doc, setDoc } from "firebase/firestore";
import { firestoretext } from '../firebaseCon';

export const pushDataToTestDB = async (sourceData) => {
  try {
    // Loop through the 2 items in your console log
    for (const item of sourceData) {
      // Use the specific ID from your data: "T8BPL4KeDz4HxlsF8TmC"
      const docRef = doc(firestoretext, "homeCleaningServiceDB", item.id);

      // Save the nested 'data' array into that document
      await setDoc(docRef, item);
      
      console.log(`Document ${item.id} saved to firestoretext`);
    }
    return { success: true };
  } catch (error) {
    console.error("Error pushing data:", error);
    throw error;
  }
};