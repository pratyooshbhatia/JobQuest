import { db } from '../firebase';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  getDocs,
  orderBy 
} from 'firebase/firestore';

const jobsCollection = collection(db, 'jobs');

// Create
export async function addJob(jobData, userId) {
  try {
    const docRef = await addDoc(jobsCollection, {
      ...jobData,
      userId,
      createdAt: new Date().toISOString()
    });
    return { id: docRef.id, ...jobData };
  } catch (error) {
    console.error("Error adding document: ", error);
    throw error;
  }
}

// Read
export async function getJobs(userId) {
  try {
    const q = query(
      jobsCollection, 
      where("userId", "==", userId)
    );
    const querySnapshot = await getDocs(q);
    const jobs = [];
    querySnapshot.forEach((doc) => {
      jobs.push({ id: doc.id, ...doc.data() });
    });
    // Sort client-side to avoid needing a composite index in Firestore initially
    return jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (error) {
    console.error("Error getting documents: ", error);
    throw error;
  }
}

// Update
export async function updateJobStatus(jobId, newStatus) {
  try {
    const jobRef = doc(db, 'jobs', jobId);
    await updateDoc(jobRef, {
      status: newStatus
    });
  } catch (error) {
    console.error("Error updating document: ", error);
    throw error;
  }
}

// Delete
export async function deleteJob(jobId) {
  try {
    const jobRef = doc(db, 'jobs', jobId);
    await deleteDoc(jobRef);
  } catch (error) {
    console.error("Error deleting document: ", error);
    throw error;
  }
}
