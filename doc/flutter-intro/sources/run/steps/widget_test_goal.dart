import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'package:water_log/main.dart';

void main() {
  testWidgets('滿 2000 ml 顯示達成，超過顯示多喝多少', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());

    for (var i = 0; i < 8; i++) {
      await tester.tap(find.byIcon(Icons.local_drink));
    }
    await tester.pump();
    expect(find.text('今天的目標達成了！'), findsOneWidget);

    await tester.tap(find.byIcon(Icons.local_drink));
    await tester.pump();
    expect(find.text('2250 ml'), findsOneWidget);
    expect(find.text('目標達成！多喝了 250 ml'), findsOneWidget);
  });
}
