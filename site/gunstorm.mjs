export function gunstorm(config, base) {
  const game = config.games.gunstorm;
  const result = {};
  for (const lang of ['en','ko']) {
    const t = (en,ko) => lang === 'ko' ? ko : en;
    const shared = id => base[lang].privacy.sections.find(row => row[0] === id);
    const support = t('Player support','고객 지원');
    const intro = t('Guide an evacuation convoy through an occupied port. Aim each gun separately, intercept missiles and bring down the coastal fortress.', '점령된 항만에서 대피 행렬을 지키세요. 두 포를 따로 조준해 미사일을 요격하고 해안 요새를 무너뜨리세요.');
    const description = t('Local saves, motion controls, rewarded ads and support requests in GUNSTORM: BREAKWATER.', 'GUNSTORM: BREAKWATER의 기기 내 저장, 기울기 조작, 보상형 광고와 문의 처리 안내입니다.');
    result[lang] = {
      home: {
        title: game.name+t(' | ProjectUnknown',' 게임 소개 | ProjectUnknown'), description:intro,
        eyebrow:t('Arcade shooter','아케이드 슈팅'), headline:'GUNSTORM:<br><em>BREAKWATER</em>', intro,
        discover:t('Explore the game','게임 소개'),help:support,availability:t('Coming to iOS and Android.','iOS와 Android 출시 준비 중입니다.'),
        artAlt:t('Aircraft over the harbour','항만 상공의 항공기'),sectionLabel:t('Five stages','다섯 스테이지'),
        sectionTitle:t('Two guns.<br>One escape.','두 개의 포로<br>탈출로를 여세요.'),
        sectionIntro:t('Each hand controls a different sight.','왼손과 오른손으로 각각 하나의 조준점을 움직입니다.'),
        features:[
          ['01',t('Divide your fire','양손 사격'),t('Stop a missile with one gun while the other keeps firing at its launcher.','한쪽 포로 미사일을 막으며 다른 쪽 포로 발사대를 공격하세요.')],
          ['02',t('Follow the lights','터널의 불빛'),t('Watch for muzzle lights in the dark railway tunnel.','어두운 철도 터널에서는 적의 포구에 불이 들어오는 순간을 노리세요.')],
          ['03',t('Breach the fortress','요새 포격'),t('Charge both deck guns and concentrate fire on a single section of wall.','두 함포를 충전해 성벽 한 곳에 화력을 집중하세요.')]
        ],note:t('Single player · Landscape · 18 subtitle languages','1인 플레이 · 가로 화면 · 자막 18개 언어'),
        supportTitle:support,supportBody:t('Find help with controls and saves.','조작과 저장 관련 도움말을 확인하세요.'),supportLink:support,
        playStore:'Google Play',appStore:'App Store'
      },
      support:{
        ...base[lang].support,title:game.name,description:intro, intro:t('Get help with controls, progress and ads.','조작, 진행 기록과 광고에 관한 도움말입니다.'),
        contactBody:t('Include the stage, device model, OS and game version.','스테이지, 기종, 운영체제와 게임 버전을 알려주세요.'),
        questions:[
          [t('How can I practice?','어디서 연습하나요?'),t('Try the training range and adjust sensitivity for each hand in Settings.','훈련장에서 연습하고 설정에서 양손의 감도를 따로 조절하세요.')],
          [t('Where is my progress saved?','진행 기록은 어디에 있나요?'),t('On this device. Deleting the game or clearing app data can erase your progress.','기기에 저장합니다. 게임이나 앱 데이터를 삭제하면 진행 기록이 사라질 수 있습니다.')],
          [t('What if a rewarded ad is unavailable?','광고가 나오지 않으면 어떻게 하나요?'),t('You can retry without watching an ad.','광고를 보지 않아도 다시 시작할 수 있습니다.')]
        ]
      },
      privacy:{
        title:t('Privacy policy','개인정보처리방침'),eyebrow:game.name,description,
        intro:game.name+' · '+config.operator+' · '+game.packageName,
        summaryTitle:t('Overview','요약'),summary:description,
        sections:[
          ['local-data',t('Game data','게임 데이터'),t('<p>Progress, scores and settings stay on your device. The game uses motion sensor readings for controls locally. No game account is required. Clearing app data or uninstalling can erase local saves. Device backups are managed by your operating system.</p>','<p>진행 상황, 점수, 설정은 기기에 저장하며 기울기 센서 값은 기기에서 조작에 사용합니다. 게임 계정은 필요 없습니다. 앱 데이터 삭제 또는 앱 제거 시 저장 기록이 사라질 수 있습니다. 기기 백업은 운영체제에서 관리합니다.</p>')],
          ['ads',t('Rewarded ads','보상형 광고'),t('<p>Google AdMob provides optional rewarded ads. Its SDK may collect and share IP addresses and approximate location, device and advertising identifiers, ad views and interactions, app usage, crash logs and performance diagnostics for advertising, analytics and fraud prevention. Availability and processing depend on device settings, region and consent. Where available, revisit Ad privacy in Settings → General.</p>','<p>선택형 보상 광고에 Google AdMob을 사용합니다. SDK가 광고 제공, 분석 및 부정 방지를 위해 IP 주소와 대략적 위치, 기기 및 광고 식별자, 광고 노출 및 상호작용, 앱 사용 정보, 오류 및 성능 진단 정보를 수집하고 공유할 수 있습니다. 처리는 기기 설정, 지역 및 동의에 따라 다릅니다. 지원 지역에서는 설정 → 일반에서 광고 개인정보 선택을 변경할 수 있습니다.</p>')+'<p><a href="https://policies.google.com/privacy">Google Privacy Policy</a> · <a href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Android</a> · <a href="https://developers.google.com/admob/ios/privacy/data-disclosure">iOS</a></p>'],
          shared('support-data'),shared('website'),
          ['retention',t('Retention and deletion','보관 및 삭제'),t('<p>Support messages are retained as needed to resolve requests and comply with legal obligations. Google handles advertising data under its policies. For access or deletion requests, contact us at ','<p>문의 해결 및 법적 의무에 필요한 기간 동안 문의 내역을 보관합니다. 광고 데이터는 Google의 정책에 따라 처리됩니다. 열람 및 삭제 요청은 다음 주소로 보내주세요. ')+config.email+'</p>'],
          shared('rights'),shared('security'),shared('changes')
        ]
      }
    };
  }
  return result;
}
