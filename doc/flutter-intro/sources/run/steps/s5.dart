import 'package:material_ui/material_ui.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '喝水紀錄',
      theme: ThemeData(colorScheme: .fromSeed(seedColor: Colors.blue)),
      home: const MyHomePage(title: '喝水紀錄'),
    );
  }
}

class MyHomePage extends StatefulWidget {
  const MyHomePage({super.key, required this.title});

  final String title;

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  static const int _goal = 2000;
  int _ml = 0;

  void _drink() {
    setState(() {
      _ml += 250;
    });
  }

  void _reset() {
    setState(() {
      _ml = 0;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Theme.of(context).colorScheme.inversePrimary,
        title: Text(widget.title),
        actions: [
          IconButton(
            onPressed: _reset,
            tooltip: '重設',
            icon: const Icon(Icons.refresh),
          ),
        ],
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: .center,
          children: [
            const Text('今天喝了'),
            Text('$_ml ml', style: Theme.of(context).textTheme.headlineMedium),
            const SizedBox(height: 16),
            SizedBox(
              width: 240,
              child: LinearProgressIndicator(value: _ml / _goal),
            ),
            const SizedBox(height: 8),
            Text('目標 $_goal ml'),
            if (_ml >= _goal)
              Text(
                _ml == _goal ? '今天的目標達成了！' : '目標達成！多喝了 ${_ml - _goal} ml',
                style: TextStyle(color: Theme.of(context).colorScheme.primary),
              ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _drink,
        tooltip: '喝一杯',
        child: const Icon(Icons.local_drink),
      ),
    );
  }
}
