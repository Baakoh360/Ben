# Firebase Setup Guide for SkyLink

## 🔥 **Step 1: Access Firebase Console**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `skylink-18d6e`
3. Navigate to **Firestore Database** in the left sidebar

## 🔒 **Step 2: Set Up Security Rules**

### Option A: Secure Rules (Recommended for Production)

1. Click on the **Rules** tab in Firestore Database
2. Replace the existing rules with the content from `firebase-rules.txt`
3. Click **Publish**

### Option B: Simple Rules (For Testing)

1. Click on the **Rules** tab in Firestore Database
2. Replace the existing rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Click **Publish**

## 📊 **Step 3: Create Collections**

### Required Collections:

1. **users** - User profiles and data
2. **bookings** - Flight bookings
3. **flights** - Available flights (optional)
4. **sampleFlights** - Sample flight data (optional)

### Collection Structure:

#### Users Collection:
```
users/{userId}/
├── firstName: string
├── lastName: string
├── email: string
├── phone: string
├── profilePic: string (optional)
├── createdAt: timestamp
└── updatedAt: timestamp
```

#### Bookings Collection:
```
bookings/{bookingId}/
├── userId: string (references user)
├── origin: string
├── destination: string
├── flightNumber: string
├── departureDate: string
├── returnDate: string (optional)
├── passengers: number
├── cabinClass: string
├── totalAmount: number
├── status: string
├── specialRequests: string (optional)
├── bookingDate: timestamp
├── createdAt: timestamp
└── updatedAt: timestamp
```

## 🚀 **Step 4: Test Your Setup**

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Test booking creation:**
   - Log in to your app
   - Go to Profile page
   - Click "Add New Booking"
   - Fill out the form and submit

3. **Check Firebase Console:**
   - Go to Firestore Database
   - Verify that bookings are being created
   - Check that the data structure is correct

## 🔧 **Step 5: Troubleshooting**

### Common Issues:

#### "Permission denied" error:
- Make sure you're logged in
- Check that the Firebase rules are published
- Verify the user ID matches the booking userId

#### "Firebase connection unavailable":
- Check your internet connection
- Verify Firebase project settings
- Ensure the Firebase config is correct

#### "Validation failed":
- Check that all required fields are filled
- Verify data types (numbers for amounts, etc.)
- Ensure cabin class is one of the allowed values

## 📱 **Step 6: Production Considerations**

### Security Best Practices:

1. **Use the secure rules** from `firebase-rules.txt`
2. **Enable Firebase Authentication** if not already done
3. **Set up proper user roles** for admin functions
4. **Monitor usage** in Firebase Console
5. **Set up backups** for important data

### Performance Optimization:

1. **Index your queries** in Firebase Console
2. **Limit query results** to reasonable amounts
3. **Use pagination** for large datasets
4. **Cache frequently accessed data**

## 🎯 **Expected Behavior**

After implementing these rules, you should be able to:

✅ **Create bookings** - Users can add new flight bookings
✅ **View bookings** - Users can see their own bookings
✅ **Update bookings** - Users can modify their bookings
✅ **Delete bookings** - Users can remove their bookings
✅ **Read flights** - Users can view available flights
✅ **Secure data** - Users can only access their own data

## 🔍 **Monitoring**

### Firebase Console Monitoring:

1. **Authentication** - Check user sign-ups and logins
2. **Firestore** - Monitor database reads/writes
3. **Analytics** - Track app usage and performance
4. **Crashlytics** - Monitor for errors and crashes

### Key Metrics to Watch:

- Number of bookings created
- User authentication success rate
- Database read/write operations
- Error rates and types

## 🆘 **Support**

If you encounter issues:

1. **Check Firebase Console** for error messages
2. **Review browser console** for JavaScript errors
3. **Verify network connectivity**
4. **Test with simple rules first**
5. **Check Firebase project settings**

---

**Your SkyLink application should now be fully functional with proper Firebase security rules!** 🎉 