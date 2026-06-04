// index.js
// This script illustrates how to safely retrieve and check a secret token in a CI/CD environment.

console.log("=========================================");
console.log("   GitHub Secrets Verification Script    ");
console.log("=========================================");

const secretToken = process.env.MY_SECRET_TOKEN;

if (!secretToken) {
  console.error(
    "❌ Error: MY_SECRET_TOKEN environment variable is not defined!",
  );
  console.error(
    "Please configure the secret in GitHub repository settings or set it locally.",
  );
  process.exit(1); // Exit with a non-zero code to fail the GitHub Actions workflow
}

console.log(
  "✅ Success: MY_SECRET_TOKEN has been retrieved from the environment!",
);
console.log(`Token Details:`);
console.log(`- Token Length: ${secretToken.length} characters`);

// Safely display a masked preview of the secret token without printing it entirely.
if (secretToken.length <= 4) {
  console.log(`- Masked preview: **** (Token is too short to safely preview)`);
} else {
  const previewStart = secretToken.substring(0, 2);
  const previewEnd = secretToken.substring(secretToken.length - 2);
  const maskedMiddle = "*".repeat(secretToken.length - 4);
  console.log(`- Masked preview: ${previewStart}${maskedMiddle}${previewEnd}`);
}

console.log("=========================================");
console.log("   Secret token verification completed.   ");
console.log("=========================================");
