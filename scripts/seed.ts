/**
 * Firestore Seed Script for New Dream Tourism LLC (https://dunedesertsafari.com)
 *
 * Prerequisites:
 *   1. Download your Firebase service account JSON key from:
 *      Firebase Console -> Project Settings -> Service accounts -> Generate new private key
 *   2. Save it locally as `./serviceAccountKey.json` (git-ignored via .gitignore).
 *   3. Run: npm run seed
 *      (executes: npx tsx scripts/seed.ts)
 */
import * as fs from "fs";
import * as path from "path";
import * as admin from "firebase-admin";
import {
  DEFAULT_BLOGS,
  DEFAULT_GALLERY,
  DEFAULT_REVIEWS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TOURS,
  SAMPLE_INQUIRIES,
} from "../lib/default-data";

const serviceAccountPath = path.resolve(process.cwd(), "serviceAccountKey.json");

if (!fs.existsSync(serviceAccountPath)) {
  console.error(
    "\n[seed] Missing serviceAccountKey.json in project root.\n" +
      "Download it from Firebase Console -> Project Settings -> Service accounts,\n" +
      "save it as serviceAccountKey.json (excluded in .gitignore), and re-run `npm run seed`.\n"
  );
  process.exit(1);
}

const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf8"));

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

async function seed() {
  console.log("Seeding Firestore for New Dream Tourism LLC...");

  // 1. Site Settings (site_settings/general)
  await db
    .collection("site_settings")
    .doc("general")
    .set(
      {
        ...DEFAULT_SITE_SETTINGS,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  console.log("  ✓ site_settings/general");

  // 2. Tour Packages (6 realistic desert tours)
  const tourBatch = db.batch();
  for (const tour of DEFAULT_TOURS) {
    const ref = db.collection("tours").doc(tour.id);
    tourBatch.set(ref, {
      ...tour,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  }
  await tourBatch.commit();
  console.log(`  ✓ tours (${DEFAULT_TOURS.length} packages)`);

  // 3. Customer Reviews (5 verified reviews)
  const reviewBatch = db.batch();
  for (const review of DEFAULT_REVIEWS) {
    const ref = db.collection("reviews").doc(review.id);
    reviewBatch.set(ref, review);
  }
  await reviewBatch.commit();
  console.log(`  ✓ reviews (${DEFAULT_REVIEWS.length} reviews)`);

  // 4. Gallery Photos
  const galleryBatch = db.batch();
  for (const item of DEFAULT_GALLERY) {
    const ref = db.collection("gallery").doc(item.id);
    galleryBatch.set(ref, item);
  }
  await galleryBatch.commit();
  console.log(`  ✓ gallery (${DEFAULT_GALLERY.length} photos)`);

  // 5. Blog Posts
  const blogBatch = db.batch();
  for (const post of DEFAULT_BLOGS) {
    const ref = db.collection("blogs").doc(post.id);
    blogBatch.set(ref, post);
  }
  await blogBatch.commit();
  console.log(`  ✓ blogs (${DEFAULT_BLOGS.length} articles)`);

  // 6. Sample Guest Inquiries (4 inquiries)
  const inquiryBatch = db.batch();
  for (let i = 0; i < SAMPLE_INQUIRIES.length; i++) {
    const ref = db.collection("inquiries").doc(`sample-inquiry-${i + 1}`);
    inquiryBatch.set(ref, {
      ...SAMPLE_INQUIRIES[i],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  }
  await inquiryBatch.commit();
  console.log(`  ✓ inquiries (${SAMPLE_INQUIRIES.length} sample inquiries)`);

  console.log("\nDone! Firestore seeded successfully.");
}

seed().catch((err) => {
  console.error("[seed] Failed:", err);
  process.exit(1);
});
