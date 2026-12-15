import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import 'package:water_log/main.dart';

void main() {
  testWidgets('每按一次加 250 ml', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());

    expect(find.text('0 ml'), findsOneWidget);

    await tester.tap(find.byIcon(Icons.local_drink));
    await tester.pump();

    expect(find.text('250 ml'), findsOneWidget);
  });
}
