# ShopList 📱

A modern, intuitive shopping list app built with React Native and Expo. ShopList helps you organize your grocery shopping with a clean, user-friendly interface and smooth animations.

## 📋 App Description

ShopList is a simple yet powerful shopping list application that allows users to:

- Create and manage shopping lists with ease
- Add items quickly with a simple text input
- Mark items as completed with satisfying haptic feedback
- Delete items with confirmation dialogs
- Persist data locally using AsyncStorage
- Enjoy smooth animations and transitions
- Experience a clean, modern UI with a nature-inspired color scheme

The app features a minimalist design focused on functionality and user experience, making grocery shopping more organized and efficient.

## 🛠 Tech Stack

### Core Technologies

- **React Native** (0.88) - Cross-platform mobile development
- **Expo** (SDK 58) - Development platform and toolchain
- **TypeScript** (6.0) - Type-safe JavaScript development
- **Expo Router** (58.1) - File-based routing for React Native

### Key Dependencies

- **@react-native-async-storage/async-storage** - Local data persistence
- **expo-haptics** - Haptic feedback for better UX
- **expo-notifications** - Push notification support
- **@react-native-vector-icons/entypo** - Entypo icon set
- **react-native-safe-area-context** - Safe area handling

### Development Tools

- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting
- **TypeScript ESLint** - TypeScript-specific linting rules

## 🚀 Getting Started

### Prerequisites

- Node.js 24 (24.3 or newer; the version is in `.nvmrc`)
- pnpm 12 (the project uses `pnpm-lock.yaml`; don't mix in npm or yarn). The `packageManager` field in `package.json` pins the version for Corepack and mise.
- **Android:** Android Studio with an emulator (AVD) set up, JDK 17, and `ANDROID_HOME` set
- **iOS:** Xcode with an iOS simulator runtime installed

You don't need a global Expo CLI. The scripts use the one in `node_modules`.

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd shoplist
```

2. Install dependencies:

```bash
pnpm install --frozen-lockfile
```

### Running the app

ShopList uses a **development build** (`expo-dev-client`), not Expo Go. The app has to be built and installed on the emulator or simulator once before `pnpm start` can open it. The `android/` and `ios/` folders are generated from `app.json` by `expo prebuild` and aren't committed.

1. Start your Android emulator or iOS simulator.

2. Build, install and run the app. The first build takes several minutes; later builds are incremental.

```bash
pnpm android
# or
pnpm ios
```

This creates the `android/` or `ios/` folder if it's missing, builds the app, installs it, and starts Metro.

3. After that, while the native code hasn't changed, you only need Metro:

```bash
pnpm start
# then press a (Android) or i (iOS)
```

Rebuild with `pnpm android` / `pnpm ios` after you add or upgrade a package with native code, change `app.json`, or upgrade Expo.

### Scripts

| Script                                  | What it does                                                              |
| --------------------------------------- | ------------------------------------------------------------------------- |
| `pnpm start`                            | Starts Metro for an installed development build                           |
| `pnpm android` / `pnpm ios`             | Builds and installs the development build, then starts Metro              |
| `pnpm build:android` / `pnpm build:ios` | Builds and installs the development build without starting Metro          |
| `pnpm native:clean`                     | Deletes and regenerates the `android/` and `ios/` folders from `app.json` |
| `pnpm lint`                             | Runs ESLint with Prettier                                                 |

To pick a specific emulator or simulator, pass its name: `pnpm android --device Pixel_8_Pro_API_36`. On Android that's the AVD name, not the `adb devices` ID.

### Troubleshooting

- **"No development build (com.shoplist.app) for this project is installed":** the app isn't on that device yet. Run `pnpm android` or `pnpm ios`.
- **"React Native version mismatch" after changing Expo SDK or React Native versions:** Metro is serving cached JavaScript from the old version. Stop Metro and run `pnpm start --clear`.

## 📱 Features

### Current Features

- ✅ Add new shopping list items
- ✅ Mark items as completed/incomplete
- ✅ Delete items with confirmation
- ✅ Local data persistence
- ✅ Haptic feedback for interactions
- ✅ Smooth animations and transitions
- ✅ Responsive design
- ✅ Clean, modern UI

## 🔮 Future Enhancements

### Multi-User & Collaboration

- **Family Sharing**: Allow multiple users to collaborate on shared shopping lists
- **Real-time Updates**: Sync changes across devices instantly
- **User Management**: Add/remove family members from shared lists
- **Role-based Permissions**: Different access levels for family members

### Enhanced State Management

- **Zustand Integration**: Migrate from local state to Zustand for better state management
- **Global State**: Centralized state management across the app
- **State Persistence**: Enhanced data persistence strategies

### User Experience Improvements

- **Favorite Items**: Quick-add frequently purchased items
- **Smart Suggestions**: AI-powered item suggestions based on shopping history
- **Voice Input**: Add items using voice commands
- **Barcode Scanner**: Scan product barcodes to add items

### Profile & Personalization

- **Complete Profile Page**: User settings, preferences, and account management
- **Custom Themes**: Multiple color schemes and themes
- **Personalization**: Customizable app appearance and behavior
- **User Statistics**: Shopping patterns and insights

### Category Management

- **Dynamic Categories**: Add, edit, and remove custom categories
- **Category-based Organization**: Group items by categories
- **Smart Categorization**: Auto-categorize items based on name
- **Category Icons**: Visual category representation

### Advanced List Management

- **Multiple Lists**: Create separate lists for different stores
- **List Management Page**: Centralized view to manage all shopping lists
- **Store-specific Lists**: Pre-configured lists for different grocery stores
- **List Templates**: Save and reuse common shopping patterns
- **List Sharing**: Share individual lists with specific people

### Additional Features

- **Offline Support**: Full functionality without internet connection
- **Data Export**: Export shopping lists to various formats
- **Recipe Integration**: Add ingredients from recipes to shopping lists

## 📁 Project Structure

```bash
shoplist/
├── app/                    # App screens and navigation
│   ├── _layout.tsx        # Root layout configuration
│   ├── index.tsx          # Home/login screen
│   ├── groceryList.tsx    # Main shopping list screen
│   ├── categories.tsx     # Categories management
│   └── profile.tsx        # User profile
├── components/            # Reusable UI components
│   ├── ShoppingListItem.tsx
│   └── ShoppingListItem.styles.tsx
├── types/                 # TypeScript type definitions
│   └── shoppingList.types.ts
├── utils/                 # Utility functions
│   ├── storage.ts         # Local storage utilities
│   ├── orderList.ts       # List ordering logic
│   └── pushNotifications.ts
├── assets/                # Images and icons
├── theme.ts              # App theme and colors
└── package.json          # Dependencies and scripts
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev/)
- Icons by [Expo Vector Icons](https://docs.expo.dev/guides/icons/)
- Inspired by modern mobile app design principles

---

**ShopList** - Making grocery shopping simple and organized! 🛒✨
