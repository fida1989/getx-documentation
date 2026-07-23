const GETX_DOCS = [
  {
    id: "getting-started",
    category: "Basics",
    title: "Getting Started",
    summary: "Learn what GetX is, how to install it, and configure it as your application's entrypoint.",
    blocks: [
      {
        type: "note",
        text: "<strong>Disclaimer:</strong> This is an <em>unofficial</em>, simplified community documentation. For official package documentation, bug reports, and pull requests, refer to <a href='https://pub.dev/packages/get' target='_blank' rel='noopener noreferrer'>pub.dev/packages/get</a> and <a href='https://github.com/jonataslaw/getx' target='_blank' rel='noopener noreferrer'>GitHub</a>."
      },
      {
        type: "heading",
        text: "What is GetX?"
      },
      {
        type: "paragraph",
        text: "GetX is an ultra-lightweight, extremely powerful framework for Flutter that provides high-performance state management, intelligent dependency injection, and quick, context-free route management."
      },
      {
        type: "paragraph",
        text: "It is built on three core pillars:"
      },
      {
        type: "list",
        items: [
          "<strong>State Management:</strong> Zero-boilerplate reactive and simple controllers.",
          "<strong>Route Management:</strong> Clean navigation and page transitions without requiring BuildContext.",
          "<strong>Dependency Injection:</strong> Intelligent memory-aware container that automatically disposes resources."
        ]
      },
      {
        type: "heading",
        text: "Installation"
      },
      {
        type: "paragraph",
        text: "Add the <code>get</code> package to your <code>pubspec.yaml</code> file:"
      },
      {
        type: "code",
        language: "yaml",
        code: "dependencies:\n  flutter:\n    sdk: flutter\n  get: ^4.7.3"
      },
      {
        type: "heading",
        text: "App Initialization"
      },
      {
        type: "paragraph",
        text: "To unlock route management and UI utilities without BuildContext, you must change your <code>MaterialApp</code> to <code>GetMaterialApp</code> in your entrypoint:"
      },
      {
        type: "code",
        language: "dart",
        code: "import 'package:flutter/material.dart';\nimport 'package:get/get.dart';\n\nvoid main() {\n  runApp(\n    GetMaterialApp(\n      title: \"My GetX App\",\n      home: HomeScreen(),\n    ),\n  );\n}"
      },
      {
        type: "note",
        text: "<strong>Note:</strong> GetMaterialApp is not just a wrapper. It is a pre-configured widget that configures the Navigator and provides GetX's custom navigation channels internally."
      }
    ]
  },
  {
    id: "state-management",
    category: "Pillars",
    title: "State Management",
    summary: "Discover the difference between Simple State Management and Reactive State Management in GetX.",
    blocks: [
      {
        type: "heading",
        text: "State Management Overview"
      },
      {
        type: "paragraph",
        text: "GetX provides two state management solutions: <strong>Reactive (Rx)</strong> and <strong>Simple (GetBuilder)</strong>. Unlike traditional state managers, GetX does not rely on Streams or ChangeNotifier internally, making it highly memory-efficient."
      },
      {
        type: "simulator",
        simulatorId: "state-simulator"
      },
      {
        type: "heading",
        text: "1. Reactive State Manager (Obx)"
      },
      {
        type: "paragraph",
        text: "Reactive programming is incredibly simple with GetX. You do not need to create Streams or StreamControllers. You simply make any variable observable by appending <code>.obs</code>, and wrap your widget with <code>Obx()</code>."
      },
      {
        type: "code",
        language: "dart",
        code: "// Controller\nclass CounterController extends GetxController {\n  // Adding .obs makes the variable observable (RxInt)\n  var count = 0.obs;\n\n  void increment() => count++;\n}\n\n// UI\nclass CounterView extends StatelessWidget {\n  // Inject controller using Get.put()\n  final CounterController controller = Get.put(CounterController());\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: Text(\"Reactive Counter\")),\n      body: Center(\n        // Obx will rebuild ONLY this Text widget when count changes\n        child: Obx(() => Text(\"Clicks: ${controller.count}\")),\n      ),\n      floatingActionButton: FloatingActionButton(\n        onPressed: controller.increment,\n        child: Icon(Icons.add),\n      ),\n    );\n  }\n}"
      },
      {
        type: "heading",
        text: "2. Simple State Manager (GetBuilder)"
      },
      {
        type: "paragraph",
        text: "If you want manual control over widget rebuilds or want to conserve memory to the absolute maximum, use the Simple State Manager. It does not use observables and only rebuilds when you explicitly call <code>update()</code> in the controller."
      },
      {
        type: "code",
        language: "dart",
        code: "// Controller\nclass SimpleCounterController extends GetxController {\n  int count = 0; // Simple primitive variable\n\n  void increment() {\n    count++;\n    update(); // Triggers GetBuilder widgets to rebuild\n  }\n}\n\n// UI\nclass SimpleCounterView extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: Text(\"Simple Counter\")),\n      body: Center(\n        // Wrap with GetBuilder to listen for update()\n        child: GetBuilder<SimpleCounterController>(\n          init: SimpleCounterController(),\n          builder: (controller) => Text(\"Clicks: ${controller.count}\"),\n        ),\n      ),\n      floatingActionButton: FloatingActionButton(\n        // Retrieve controller using Get.find() or from builder scope\n        onPressed: () => Get.find<SimpleCounterController>().increment(),\n        child: Icon(Icons.add),\n      ),\n    );\n  }\n}"
      },
      {
        type: "heading",
        text: "Comparison: Reactive vs Simple"
      },
      {
        type: "table",
        headers: ["Feature", "Reactive (Obx)", "Simple (GetBuilder)"],
        rows: [
          ["Syntax", "var x = 0.obs; Obx()", "int x = 0; GetBuilder()"],
          ["Triggers", "Automatic on value change", "Manual via update()"],
          ["Boilerplate", "Extremely Low", "Very Low"],
          ["Memory Footprint", "Slightly higher (due to Streams)", "Absolute Minimum"],
          ["Use Case", "Real-time updates, forms, web sockets", "Large lists, bulk actions, simple triggers"]
        ]
      }
    ]
  },
  {
    id: "route-management",
    category: "Pillars",
    title: "Route Management",
    summary: "Navigate, close screens, and clear the navigation stack without using a BuildContext.",
    blocks: [
      {
        type: "heading",
        text: "Navigation Without Context"
      },
      {
        type: "paragraph",
        text: "Usually, routing in Flutter requires the context parameter (e.g. <code>Navigator.of(context).push(...)</code>), which makes it difficult to trigger navigation from within background services, controllers, or non-UI code."
      },
      {
        type: "paragraph",
        text: "GetX eliminates this requirement entirely, offering a simple and elegant navigation syntax."
      },
      {
        type: "simulator",
        simulatorId: "route-simulator"
      },
      {
        type: "heading",
        text: "Core Routing Operations"
      },
      {
        type: "list",
        items: [
          "<code>Get.to(DetailScreen());</code> - Navigate to a new screen. Pushes the screen onto the navigation stack.",
          "<code>Get.back();</code> - Close the current active screen (equivalent to popping the top route).",
          "<code>Get.off(DetailScreen());</code> - Navigate to a new screen AND close the current screen. It replaces the top item in the stack.",
          "<code>Get.offAll(HomeScreen());</code> - Clear all previous routes from the stack and set the new screen as the root route."
        ]
      },
      {
        type: "heading",
        text: "Named Routes"
      },
      {
        type: "paragraph",
        text: "To structure larger applications, define named routes inside <code>GetMaterialApp</code> using <code>GetPage</code>:"
      },
      {
        type: "code",
        language: "dart",
        code: "GetMaterialApp(\n  initialRoute: '/',\n  getPages: [\n    GetPage(name: '/', page: () => HomeScreen()),\n    GetPage(name: '/details', page: () => DetailsScreen()),\n    GetPage(\n      name: '/profile',\n      page: () => ProfileScreen(),\n      transition: Transition.cupertino, // Custom page transition\n    ),\n  ],\n);"
      },
      {
        type: "paragraph",
        text: "Navigate to named routes using:"
      },
      {
        type: "code",
        language: "dart",
        code: "// 1. Pass complex objects via arguments\nGet.toNamed('/profile', arguments: UserModel(id: 42, name: 'Alex'));\n\n// Access arguments inside target controller or view\nUserModel user = Get.arguments;\n\n// 2. Pass URL parameters & query strings\nGet.toNamed('/user/101?status=active');\n\n// Define route with path parameters\nGetPage(name: '/user/:id', page: () => UserDetailView());\n\n// Retrieve parameters in controller\nString userId = Get.parameters['id']!; // '101'\nString status = Get.parameters['status']!; // 'active'"
      },
      {
        type: "heading",
        text: "Route Guards & Middlewares"
      },
      {
        type: "paragraph",
        text: "GetX allows you to run actions before a route is loaded, perfect for authentication checks. You can create a middleware by extending <code>GetMiddleware</code>:"
      },
      {
        type: "code",
        language: "dart",
        code: "class AuthMiddleware extends GetMiddleware {\n  @override\n  RouteSettings? redirect(String? route) {\n    bool isLoggedIn = AuthService.to.isLoggedIn;\n    // Redirect to login page if user is not logged in\n    return isLoggedIn ? null : RouteSettings(name: '/login');\n  }\n}\n\n// Hook middleware to a GetPage\nGetPage(\n  name: '/profile',\n  page: () => ProfileScreen(),\n  middlewares: [AuthMiddleware()],\n);"
      }
    ]
  },
  {
    id: "dependency-injection",
    category: "Pillars",
    title: "Dependency Injection",
    summary: "Control how class instances are initialized, stored, and garbage-collected automatically.",
    blocks: [
      {
        type: "heading",
        text: "Smart Dependency Management"
      },
      {
        type: "paragraph",
        text: "GetX has a powerful and simple dependency manager that lets you retrieve any class instance (like controllers or services) in a single line of code, without using InheritedWidget or Provider."
      },
      {
        type: "paragraph",
        text: "More importantly, when a screen using a controller is closed, the controller is automatically disposed of and deleted from memory!"
      },
      {
        type: "simulator",
        simulatorId: "dependency-simulator"
      },
      {
        type: "heading",
        text: "Ways to Inject Dependencies"
      },
      {
        type: "paragraph",
        text: "GetX offers several strategies to register your instances depending on how and when you want them created:"
      },
      {
        type: "list",
        items: [
          "<strong>Get.put&lt;T&gt;(Dependency())</strong> - Instantiates and registers the dependency immediately in memory. Perfect for global controllers or active tabs.",
          "<strong>Get.lazyPut&lt;T&gt;(() =&gt; Dependency())</strong> - Registers the dependency but does NOT instantiate it. It will only be created when <code>Get.find()</code> is called for the first time. Saves substantial memory.",
          "<strong>Get.putAsync&lt;T&gt;(() async =&gt; Dependency())</strong> - Used when registering asynchronous dependencies, like starting a local database.",
          "<strong>Get.create&lt;T&gt;(() =&gt; Dependency())</strong> - Creates a new instance of the dependency every single time <code>Get.find()</code> is called, rather than returning a singleton."
        ]
      },
      {
        type: "heading",
        text: "Retrieving Dependencies"
      },
      {
        type: "paragraph",
        text: "To retrieve your dependency anywhere in the application, simply call <code>Get.find()</code>:"
      },
      {
        type: "code",
        language: "dart",
        code: "class DetailsView extends StatelessWidget {\n  // GetX will find the previously registered CounterController\n  final CounterController controller = Get.find();\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: Center(\n        child: Text(\"Current Count: ${controller.count}\"),\n      ),\n    );\n  }\n}"
      },
      {
        type: "heading",
        text: "Bindings: Organizing Setup"
      },
      {
        type: "paragraph",
        text: "Instead of writing all your dependency setups in your UI code, you can group them into a <code>Bindings</code> class and link it to your routes:"
      },
      {
        type: "code",
        language: "dart",
        code: "class HomeBinding extends Bindings {\n  @override\n  void dependencies() {\n    Get.lazyPut(() => CounterController());\n    Get.lazyPut(() => UserService());\n  }\n}\n\n// Connect the binding to a GetPage route\nGetPage(\n  name: '/home',\n  page: () => HomeScreen(),\n  binding: HomeBinding(),\n);"
      }
    ]
  },
  {
    id: "utilities",
    category: "Utilities",
    title: "UI Utilities & Themes",
    summary: "Trigger Snackbars, Dialogs, Bottom Sheets, and theme switches instantly without BuildContext.",
    blocks: [
      {
        type: "heading",
        text: "Contextless UI Elements"
      },
      {
        type: "paragraph",
        text: "GetX makes it incredibly easy to open alerts, dialogs, and sheets from anywhere in your codebase, including background tasks or API interceptors."
      },
      {
        type: "heading",
        text: "1. Snackbars"
      },
      {
        type: "paragraph",
        text: "Create custom, animated snackbars that display on top or bottom of the screen:"
      },
      {
        type: "code",
        language: "dart",
        code: "Get.snackbar(\n  \"Notification\",\n  \"Task completed successfully!\",\n  snackPosition: SnackPosition.BOTTOM,\n  backgroundColor: Colors.green.withOpacity(0.8),\n  colorText: Colors.white,\n  duration: Duration(seconds: 3),\n);"
      },
      {
        type: "heading",
        text: "2. Dialogs"
      },
      {
        type: "paragraph",
        text: "Show default clean alerts or custom dialog overlays instantly:"
      },
      {
        type: "code",
        language: "dart",
        code: "// Show a quick default dialog\nGet.defaultDialog(\n  title: \"Alert\",\n  middleText: \"Are you sure you want to exit?\",\n  onConfirm: () => print(\"Confirmed\"),\n  onCancel: () => print(\"Cancelled\"),\n);\n\n// Show a completely custom dialog widget\nGet.dialog(\n  AlertDialog(\n    title: Text(\"Custom\"),\n    content: Text(\"This is a custom popup.\"),\n  ),\n);"
      },
      {
        type: "heading",
        text: "3. Bottom Sheets"
      },
      {
        type: "paragraph",
        text: "Trigger bottom sheets without context. Ideal for option menus and configurations:"
      },
      {
        type: "code",
        language: "dart",
        code: "Get.bottomSheet(\n  Container(\n    color: Colors.white,\n    child: Wrap(\n      children: [\n        ListTile(\n          leading: Icon(Icons.music_note),\n          title: Text('Music'),\n          onTap: () => {}),\n        ListTile(\n          leading: Icon(Icons.videocam),\n          title: Text('Video'),\n          onTap: () => {}),\n      ],\n    ),\n  )\n);"
      },
      {
        type: "heading",
        text: "4. Theme Customization"
      },
      {
        type: "paragraph",
        text: "Change the dark or light theme dynamically at runtime in one line:"
      },
      {
        type: "code",
        language: "dart",
        code: "// Switch to Dark Theme\nGet.changeTheme(ThemeData.dark());\n\n// Switch to Light Theme\nGet.changeTheme(ThemeData.light());"
      },
      {
        type: "heading",
        text: "5. Internationalization & Translation"
      },
      {
        type: "paragraph",
        text: "Translate text using a simple Map extension setup:"
      },
      {
        type: "code",
        language: "dart",
        code: "// 1. Define translations\nclass Messages extends Translations {\n  @override\n  Map<String, Map<String, String>> get keys => {\n    'en_US': {\n      'hello': 'Hello World',\n    },\n    'es_ES': {\n      'hello': 'Hola Mundo',\n    }\n  };\n}\n\n// 2. Register translations in your app entrypoint\nGetMaterialApp(\n  translations: Messages(),\n  locale: Locale('en', 'US'), // default language\n  fallbackLocale: Locale('en', 'US'),\n);\n\n// 3. Use in your widget by adding .tr to the key\nText('hello'.tr);\n\n// 4. Change language dynamically\nGet.updateLocale(Locale('es', 'ES'));"
      },
      {
        type: "heading",
        text: "6. Built-in GetUtils Validators"
      },
      {
        type: "paragraph",
        text: "GetX comes with a suite of regex-free validation helper methods built into <code>GetUtils</code>:"
      },
      {
        type: "code",
        language: "dart",
        code: "// Email & Phone Validation\nbool isEmail = GetUtils.isEmail(\"user@example.com\"); // true\nbool isPhone = GetUtils.isPhoneNumber(\"+1234567890\"); // true\n\n// URL & Numeric Validation\nbool isUrl = GetUtils.isURL(\"https://pub.dev/packages/get\"); // true\nbool isNum = GetUtils.isNum(\"42\"); // true\n\n// String case formatting\nString capitalized = GetUtils.capitalizeFirst(\"flutter\"); // 'Flutter'"
      }
    ]
  },
  {
    id: "getconnect",
    category: "Advanced",
    title: "GetConnect Client",
    summary: "Make HTTP requests, setup headers/interceptors, and handle UI fetch states cleanly.",
    blocks: [
      {
        type: "heading",
        text: "GetConnect Overview"
      },
      {
        type: "paragraph",
        text: "<code>GetConnect</code> is a lightweight HTTP client and WebSocket connector that allows you to easily connect to your backend API via GET, POST, PUT, and DELETE operations, without external dependencies like Dio or http."
      },
      {
        type: "heading",
        text: "Creating an API Provider"
      },
      {
        type: "paragraph",
        text: "Simply extend <code>GetConnect</code> to declare your methods:"
      },
      {
        type: "code",
        language: "dart",
        code: "class UserProvider extends GetConnect {\n  // Set the base URL for requests\n  @override\n  void onInit() {\n    httpClient.baseUrl = 'https://api.example.com';\n\n    // Add request interceptors (e.g. inject JWT token)\n    httpClient.addRequestModifier<dynamic>((request) {\n      request.headers['Authorization'] = 'Bearer token_xyz';\n      return request;\n    });\n  }\n\n  // GET Request example\n  Future<Response> getUser(int id) => get('/users/$id');\n\n  // POST Request example\n  Future<Response> createUser(Map data) => post('/users', data);\n}"
      },
      {
        type: "heading",
        text: "StateMixin: Managing Request State"
      },
      {
        type: "paragraph",
        text: "One of the best utilities to combine with <code>GetConnect</code> is <code>StateMixin</code> inside a controller. It completely removes the need to write boolean indicators (<code>isLoading</code>, <code>isError</code>) in your controllers."
      },
      {
        type: "code",
        language: "dart",
        code: "// Controller using StateMixin\nclass UserController extends GetxController with StateMixin<User> {\n  final UserProvider provider = Get.put(UserProvider());\n\n  @override\n  void onInit() {\n    super.onInit();\n    fetchUser();\n  }\n\n  void fetchUser() {\n    // Set loading state initially\n    change(null, status: RxStatus.loading());\n\n    provider.getUser(1).then((response) {\n      if (response.hasError) {\n        // Set error state\n        change(null, status: RxStatus.error(response.statusText));\n      } else {\n        User user = User.fromJson(response.body);\n        // Set success state with data\n        change(user, status: RxStatus.success());\n      }\n    });\n  }\n}"
      },
      {
        type: "paragraph",
        text: "In the view, use the <code>obx()</code> method to define different layouts for each state automatically:"
      },
      {
        type: "code",
        language: "dart",
        code: "class UserView extends GetView<UserController> {\n  @override\n  Widget build(BuildContext context) {\n    // controller.obx handles state routing automatically!\n    return Scaffold(\n      body: controller.obx(\n        (user) => Text(\"Hello ${user!.name}\"), // Success view\n        onLoading: CircularProgressIndicator(), // Loading view\n        onError: (error) => Text(\"Error: $error\"), // Error view\n      ),\n    );\n  }\n}"
      }
    ]
  },
  {
    id: "reactive-workers",
    category: "Pillars",
    title: "Reactive Workers",
    summary: "Execute background actions automatically when Rx variables change using ever, once, debounce, interval, and throttle.",
    blocks: [
      {
        type: "heading",
        text: "What are Workers?"
      },
      {
        type: "paragraph",
        text: "Workers are reactive event listeners in GetX that observe <code>Rx</code> variables and execute side-effects (like API calls, analytics logging, or validation) without triggering UI widget rebuilds."
      },
      {
        type: "note",
        text: "<strong>Important:</strong> Workers must always be initialized inside the <code>onInit()</code> lifecycle method of a <code>GetxController</code>."
      },
      {
        type: "heading",
        text: "The 5 Worker Types"
      },
      {
        type: "list",
        items: [
          "<code>ever(rxVar, callback)</code> - Called every single time the observable value changes.",
          "<code>once(rxVar, callback)</code> - Called ONLY the very first time the observable value changes.",
          "<code>debounce(rxVar, callback, time)</code> - Waits for a pause in changes before calling. Perfect for search bars to avoid spamming APIs.",
          "<code>interval(rxVar, callback, time)</code> - Executes at most once per duration, ignoring changes during the cooldown window.",
          "<code>throttle(rxVar, callback, time)</code> - Executes immediately on the first change, then ignores subsequent changes for the specified duration."
        ]
      },
      {
        type: "heading",
        text: "Search Input Debouncing Example"
      },
      {
        type: "paragraph",
        text: "Here is how to build a search controller that waits 500 milliseconds after the user stops typing before making an API call:"
      },
      {
        type: "code",
        language: "dart",
        code: "class SearchController extends GetxController {\n  var searchQuery = ''.obs;\n  Worker? _searchWorker;\n\n  @override\n  void onInit() {\n    super.onInit();\n\n    // Debounce waits 500ms after the last character typed\n    _searchWorker = debounce(\n      searchQuery,\n      (query) => performSearch(query),\n      time: Duration(milliseconds: 500),\n    );\n  }\n\n  void performSearch(String query) {\n    if (query.isNotEmpty) {\n      print(\"Searching API for: $query\");\n    }\n  }\n\n  @override\n  void onClose() {\n    // Workers cancel automatically, or can be explicitly disposed\n    _searchWorker?.dispose();\n    super.onClose();\n  }\n}"
      },
      {
        type: "heading",
        text: "Worker Comparison Table"
      },
      {
        type: "table",
        headers: ["Worker", "Trigger Behavior", "Common Real-World Use Case"],
        rows: [
          ["ever", "Every change", "Auto-saving draft forms, syncing live chat"],
          ["once", "First change only", "Welcome dialogs, tutorial hints, first login trigger"],
          ["debounce", "After user pauses typing", "Search inputs, autocomplete suggestions"],
          ["interval", "Periodic max execution", "Preventing double-clicks, spam control"],
          ["throttle", "Immediate then cooldown", "Scroll events, window resize triggers"]
        ]
      }
    ]
  },
  {
    id: "get-storage",
    category: "Utilities",
    title: "GetStorage Local Persistence",
    summary: "Fast, synchronous key-value storage engine for session tokens, user settings, and offline data.",
    blocks: [
      {
        type: "heading",
        text: "What is GetStorage?"
      },
      {
        type: "paragraph",
        text: "<code>GetStorage</code> is an ultra-fast, synchronous key-value database built specifically for Flutter by the GetX team. It combines the speed of memory reads with automatic background persistence, making it faster than SharedPreferences."
      },
      {
        type: "heading",
        text: "Setup & Initialization"
      },
      {
        type: "paragraph",
        text: "First, initialize <code>GetStorage</code> inside your <code>main()</code> entrypoint before <code>runApp()</code>:"
      },
      {
        type: "code",
        language: "dart",
        code: "import 'package:flutter/material.dart';\nimport 'package:get/get.dart';\nimport 'package:get_storage/get_storage.dart';\n\nvoid main() async {\n  // Ensure Flutter bindings & GetStorage are ready\n  WidgetsFlutterBinding.ensureInitialized();\n  await GetStorage.init();\n\n  runApp(GetMaterialApp(home: HomeScreen()));\n}"
      },
      {
        type: "heading",
        text: "Basic CRUD Operations"
      },
      {
        type: "code",
        language: "dart",
        code: "final box = GetStorage();\n\n// 1. Write values (Supports String, int, double, bool, List, Map)\nbox.write('isLoggedIn', true);\nbox.write('username', 'Alex');\nbox.write('user_profile', {'id': 101, 'role': 'admin'});\n\n// 2. Read values (Returns null if key does not exist)\nbool isAuth = box.read('isLoggedIn') ?? false;\nString name = box.read('username') ?? 'Guest';\n\n// 3. Listen to changes in real-time\nbox.listenKey('username', (val) {\n  print(\"Username changed to: $val\");\n});\n\n// 4. Remove a key or erase container\nbox.remove('username');\nbox.erase(); // Erases all keys"
      },
      {
        type: "heading",
        text: "Binding Storage to Reactive State"
      },
      {
        type: "paragraph",
        text: "You can seamlessly sync a GetX observable variable directly with <code>GetStorage</code>:"
      },
      {
        type: "code",
        language: "dart",
        code: "class SettingsController extends GetxController {\n  final _box = GetStorage();\n  var isDarkMode = false.obs;\n\n  @override\n  void onInit() {\n    super.onInit();\n    // Load saved value on startup\n    isDarkMode.value = _box.read('isDarkMode') ?? false;\n\n    // Automatically save whenever isDarkMode changes\n    ever(isDarkMode, (val) => _box.write('isDarkMode', val));\n  }\n\n  void toggleTheme() => isDarkMode.toggle();\n}"
      }
    ]
  },
  {
    id: "base-widgets",
    category: "Utilities",
    title: "Base Widgets & Responsive UI",
    summary: "Simplify views using GetView, GetWidget, and build responsive layouts using GetResponsiveView.",
    blocks: [
      {
        type: "heading",
        text: "GetView<T>"
      },
      {
        type: "paragraph",
        text: "<code>GetView<T></code> is a lightweight substitute for <code>StatelessWidget</code>. It automatically exposes a typed <code>controller</code> property, eliminating the need to call <code>Get.find<T>()</code> inside your <code>build()</code> method."
      },
      {
        type: "code",
        language: "dart",
        code: "class ProfileView extends GetView<ProfileController> {\n  @override\n  Widget build(BuildContext context) {\n    // 'controller' is automatically retrieved via Get.find()\n    return Scaffold(\n      appBar: AppBar(title: Text(controller.title)),\n      body: Obx(() => Text(\"User: ${controller.userName}\")),\n    );\n  }\n}"
      },
      {
        type: "heading",
        text: "GetWidget<T>"
      },
      {
        type: "paragraph",
        text: "Similar to <code>GetView</code>, but <code>GetWidget</code> caches the controller instance internally. It is ideal when using tagged instances or factories with <code>Get.create()</code>."
      },
      {
        type: "heading",
        text: "GetResponsiveView for Multi-Device Layouts"
      },
      {
        type: "paragraph",
        text: "Instead of writing verbose <code>MediaQuery</code> or <code>LayoutBuilder</code> conditional blocks, extend <code>GetResponsiveView</code> to automatically render different screens for Phone, Tablet, Desktop, and Watch."
      },
      {
        type: "code",
        language: "dart",
        code: "class DashboardView extends GetResponsiveView<DashboardController> {\n  @override\n  Widget? phone() => Scaffold(body: MobileLayout());\n\n  @override\n  Widget? tablet() => Scaffold(body: TabletLayout());\n\n  @override\n  Widget? desktop() => Scaffold(\n    body: Row(\n      children: [\n        SidebarWidget(),\n        Expanded(child: DesktopMainContent()),\n      ],\n    ),\n  );\n}"
      }
    ]
  },
  {
    id: "advanced-di",
    category: "Advanced",
    title: "Advanced DI & Lifecycles",
    summary: "Master permanent instances, tagged controllers, lifecycle hooks, and memory leak prevention.",
    blocks: [
      {
        type: "heading",
        text: "Permanent Controllers & Singletons"
      },
      {
        type: "paragraph",
        text: "By default, GetX disposes controllers when their associated screen route closes. If you need a controller (like an Authentication or Theme service) to remain active throughout the app's lifetime, set <code>permanent: true</code>:"
      },
      {
        type: "code",
        language: "dart",
        code: "// Will remain in RAM permanently even if routes pop\nGet.put(AuthService(), permanent: true);"
      },
      {
        type: "heading",
        text: "Tagged Dependencies"
      },
      {
        type: "paragraph",
        text: "If you need multiple instances of the same controller class (e.g. separate cart controllers for separate shopping tabs), use the <code>tag</code> parameter:"
      },
      {
        type: "code",
        language: "dart",
        code: "// Register separate instances using tags\nGet.put(CartController(), tag: 'tab_electronics');\nGet.put(CartController(), tag: 'tab_fashion');\n\n// Retrieve a specific tagged instance\nfinal electronicsCart = Get.find<CartController>(tag: 'tab_electronics');"
      },
      {
        type: "heading",
        text: "GetxController Lifecycle Hooks"
      },
      {
        type: "paragraph",
        text: "Understanding the controller lifecycle ensures clean memory management and prevents memory leaks:"
      },
      {
        type: "list",
        items: [
          "<code>onInit()</code> - Called immediately when the controller is allocated in memory. Ideal for initializing workers and loading initial state.",
          "<code>onReady()</code> - Called 1 frame after <code>onInit()</code>, once the widget rendered on screen. Perfect for opening dialogs, snackbars, or async fetch requests.",
          "<code>onClose()</code> - Called before the controller is deleted from memory. Essential for closing StreamControllers, TextEditingControllers, and Timers."
        ]
      },
      {
        type: "code",
        language: "dart",
        code: "class VideoPlayerController extends GetxController {\n  late AnimationController animController;\n\n  @override\n  void onInit() {\n    super.onInit();\n    print(\"1. Memory allocated\");\n  }\n\n  @override\n  void onReady() {\n    super.onReady();\n    print(\"2. UI rendered. Safe to show dialogs.\");\n  }\n\n  @override\n  void onClose() {\n    animController.dispose(); // Prevent animation memory leak!\n    super.onClose();\n    print(\"3. Memory released\");\n  }\n}"
      }
    ]
  },
  {
    id: "nested-navigation",
    category: "Advanced",
    title: "Nested Navigation & Tabs",
    summary: "Build persistent bottom navigation bars with independent route stacks using Get.nestedKey.",
    blocks: [
      {
        type: "heading",
        text: "Why Nested Navigation?"
      },
      {
        type: "paragraph",
        text: "When building applications with a persistent <code>BottomNavigationBar</code>, you often want each tab to maintain its own navigation stack. GetX provides <code>Get.nestedKey(id)</code> to achieve contextless nested routing."
      },
      {
        type: "heading",
        text: "Implementation Guide"
      },
      {
        type: "paragraph",
        text: "Wrap your main body area with a <code>Navigator</code> widget assigned a unique <code>Get.nestedKey(id)</code> integer:"
      },
      {
        type: "code",
        language: "dart",
        code: "class MainTabScreen extends StatelessWidget {\n  final int tabNavigatorId = 1;\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: Navigator(\n        key: Get.nestedKey(tabNavigatorId),\n        initialRoute: '/home',\n        onGenerateRoute: (settings) {\n          if (settings.name == '/home') {\n            return GetPageRoute(page: () => TabHomeScreen());\n          } else if (settings.name == '/settings') {\n            return GetPageRoute(page: () => TabSettingsScreen());\n          }\n          return null;\n        },\n      ),\n      bottomNavigationBar: BottomNavigationBar(\n        onTap: (index) {\n          if (index == 0) {\n            Get.toNamed('/home', id: tabNavigatorId);\n          } else {\n            Get.toNamed('/settings', id: tabNavigatorId);\n          }\n        },\n        items: [\n          BottomNavigationBarItem(icon: Icon(Icons.home), label: 'Home'),\n          BottomNavigationBarItem(icon: Icon(Icons.settings), label: 'Settings'),\n        ],\n      ),\n    );\n  }\n}"
      },
      {
        type: "note",
        text: "<strong>Key Rule:</strong> When triggering navigation within the nested navigator tab, always pass the <code>id</code> parameter: <code>Get.toNamed('/details', id: 1);</code>"
      }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GETX_DOCS };
}

