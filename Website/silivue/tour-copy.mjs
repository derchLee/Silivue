// Chapter titles, subtitle cues and illustrated FAQ entries share the same order as tour.json.
export default {
  en: {
    watch:'Watch demo', title:'Silivue in 35 seconds', faq:'Frequently asked questions',
    intro:'See how to check system activity in the menu bar, read a health summary and look back at the last 15 minutes.',
    note:'Silent walkthrough with captions and screenshots of the English app.',
    more:'View chapters and transcript', back:'Back to Silivue', chapters:'Video chapters',
    labels:['Menu bar','CPU','Memory','Network','Disk','Health','Performance Replay'],
    cues:[
      'Open Silivue in the menu bar to see four live readings.',
      'Compare user, system and idle CPU time.',
      'Check memory pressure alongside RAM usage.',
      'See current upload and download rates side by side.',
      'Check how much storage is still available.',
      'Review the last 24 hours or seven days in Health.',
      'Replay shows resource pressure over the last 15 minutes.'
    ],
    items:[
      ['How do I check CPU usage from the menu bar?', 'Click Silivue for a quick reading. Choose More, then CPU to compare user, system and idle time. Check the history to see whether a spike lasted.', 'CPU view showing user, system and idle percentages and core count'],
      ['Does high RAM usage mean I need more memory?', 'macOS uses spare RAM for caching. Check memory pressure while you work. If pressure stays high and your Mac feels slow, open Activity Monitor and review the Memory tab.', 'Memory pressure warning with a suggestion to check swap usage'],
      ['Why is the download rate lower than my internet speed?', 'Silivue shows how much data is moving right now. It can read near zero between transfers. Start a download to see it change, or use a speed test to measure connection capacity.', 'Live upload and download rates in KB/s'],
      ['Where can I see how much disk space is free?', 'Choose More, then Disk. The right side below the bar shows free space. Check this before a large download or a system update.', 'Disk view showing 87% used and 28.36 GB free'],
      ['How can I compare today’s activity with the past week?', 'In Health, switch between 24 Hours and 7 Days. Compare the averages and peaks, then check the timeline for repeated warnings. Export CSV saves the selected history locally.', 'Health summary with 24 Hours, 7 Days and Export CSV controls'],
      ['My Mac slowed down a moment ago. Can I see what happened?', 'Open Replay to review the last 15 minutes of local samples. A warning can point to memory pressure, for example. The app names provide context only. Use Activity Monitor to check individual processes.', 'Replay highlighting a critical memory pressure event']
    ]
  },
  zh: {
    watch:'观看演示',title:'35 秒了解 Silivue',faq:'常见问题',
    intro:'从菜单栏查看系统状态，读懂健康摘要，再用性能回顾查看最近 15 分钟的资源变化。',
    note:'静音演示，配有字幕，画面来自应用的英文界面截图。',
    more:'查看视频章节和文字版',back:'返回 Silivue 首页',chapters:'视频章节',
    labels:['菜单栏概览','CPU','内存','网络','磁盘','健康摘要','性能回顾'],
    cues:[
      '点开菜单栏里的 Silivue，同时查看四项实时指标。',
      '对比用户、系统和空闲时间各占多少 CPU 时间。',
      '结合内存使用量和内存压力，判断是否需要关注。',
      '并排查看当前的上传和下载速率。',
      '查看磁盘还剩多少可用空间。',
      '在健康摘要中切换最近 24 小时和 7 天的记录。',
      '用性能回顾查看最近 15 分钟的资源压力。'
    ],
    items:[
      ['如何在 Mac 菜单栏查看 CPU 占用？','点击菜单栏中的 Silivue 即可看到当前占用率。选择“更多”（More）→ CPU，对比用户、系统和空闲时间占比，再通过历史曲线判断高负载持续了多久。','CPU 详情中的用户、系统、空闲占比和核心数'],
      ['内存占用很高，就说明内存不够吗？','macOS 会利用空闲内存做缓存。可以先查看内存压力。如果压力持续偏高，同时操作变慢，再打开“活动监视器”的“内存”标签，查看哪些进程占用较多。','内存压力提示和检查交换空间用量的建议'],
      ['为什么下载速率比宽带套餐的网速低？','Silivue 显示此刻实际传输的数据量。没有下载任务时，读数可能接近零。开始下载文件就能看到变化。如果想了解连接的最高速率，可以另用测速工具。','以 KB/s 显示的实时上传和下载速率'],
      ['在哪里查看磁盘剩余空间？','选择“更多”（More）→ Disk。容量条下方左侧显示已用比例，右侧显示剩余空间。下载大文件或更新系统前，可以在这里确认容量是否足够。','磁盘已用 87%，剩余 28.36 GB'],
      ['怎样对比最近一天和一周的系统负载？','在健康摘要（Health）中切换“24 Hours”和“7 Days”，比较平均值和峰值，再从时间线查看哪些提醒反复出现。点击“Export CSV”可将所选时段的记录保存到本机。','健康摘要中的 24 小时、7 天和导出 CSV 按钮'],
      ['刚才电脑卡了一下，怎么回看当时发生了什么？','打开性能回顾（Replay），查看最近 15 分钟的本机采样。比如，内存压力告警可以提供排查方向。列出的应用仅供参考，不能据此认定哪个应用造成卡顿。要查看各进程的当前占用，请打开“活动监视器”。','性能回顾中显示的严重内存压力事件']
    ]
  },
  ko: {
    watch:'영상 보기',title:'35초로 보는 Silivue',faq:'자주 묻는 질문',
    intro:'메뉴 막대에서 시스템 상태를 확인하고, 상태 요약과 성능 재생으로 최근 15분의 변화를 살펴보세요.',
    note:'영어 버전의 앱 화면을 담은 무음 영상입니다. 자막을 지원합니다.',
    more:'영상 목차와 자막 보기',back:'Silivue 홈으로',chapters:'영상 목차',
    labels:['메뉴 막대','CPU','메모리','네트워크','디스크','상태 요약','성능 재생'],
    cues:[
      '메뉴 막대에서 Silivue를 열어 네 가지 실시간 지표를 확인하세요.',
      '사용자, 시스템, 유휴 CPU 시간의 비율을 비교하세요.',
      '메모리 사용량과 메모리 압력을 함께 살펴보세요.',
      '현재 업로드 속도와 다운로드 속도를 나란히 확인하세요.',
      '디스크에 남은 공간을 확인하세요.',
      '상태 요약에서 최근 24시간 또는 7일간의 기록을 살펴보세요.',
      '성능 재생에서 최근 15분간의 리소스 부담을 확인하세요.'
    ],
    items:[
      ['메뉴 막대에서 CPU 사용량을 어떻게 확인하나요?', '메뉴 막대의 Silivue를 클릭하면 현재 사용량이 표시됩니다. 더 보기(More)에서 CPU를 선택해 사용자, 시스템, 유휴 시간의 비율을 비교하세요. 그래프에서 부하가 얼마나 오래 지속됐는지 볼 수 있습니다.', 'CPU의 사용자, 시스템, 유휴 시간 비율과 코어 수'],
      ['메모리 사용량이 높으면 메모리가 부족한가요?', 'macOS는 여유 메모리를 캐시로 활용합니다. 메모리 압력을 함께 확인하세요. 압력이 계속 높고 반응이 느려지면 활성 상태 보기의 메모리 탭에서 프로세스별 사용량을 살펴보세요.', '메모리 압력 경고와 스왑 사용량 확인 안내'],
      ['다운로드 속도가 인터넷 요금제의 속도보다 낮은 이유는 무엇인가요?', 'Silivue는 현재 전송 중인 데이터의 양을 표시합니다. 전송이 없을 때는 0에 가까울 수 있습니다. 파일을 다운로드하며 변화를 살펴보세요. 회선의 최대 속도는 별도의 속도 측정 도구로 확인하세요.', 'KB/s 단위의 실시간 업로드 및 다운로드 속도'],
      ['남은 디스크 공간은 어디에서 확인하나요?', '더 보기(More)에서 디스크(Disk)를 선택하세요. 막대 아래 오른쪽에 남은 용량이 표시됩니다. 큰 파일을 다운로드하거나 시스템을 업데이트하기 전에 확인해 보세요.', '사용량 87%와 여유 공간 28.36GB가 표시된 디스크 화면'],
      ['최근 하루와 일주일의 사용량을 어떻게 비교하나요?', '상태 요약(Health)에서 24시간과 7일을 번갈아 선택하세요. 평균값과 최댓값을 비교하고 시간대별로 반복되는 경고를 확인하세요. CSV 내보내기로 선택한 기간의 기록을 기기에 저장할 수 있습니다.', '24시간과 7일 선택 및 CSV 내보내기 버튼'],
      ['방금 Mac이 느려졌는데 당시 상태를 확인할 수 있나요?', '성능 재생(Replay)에서 최근 15분간의 기록을 확인하세요. 메모리 압력 경고 등이 단서가 될 수 있습니다. 표시된 앱 이름만으로 원인을 알 수는 없습니다. 현재 프로세스별 사용량은 활성 상태 보기에서 확인하세요.', '성능 재생에 표시된 심각한 메모리 압력 경고']
    ]
  },
  de: {
    watch:'Demo ansehen',title:'Silivue in 35 Sekunden',faq:'Häufige Fragen',
    intro:'Sehen Sie sich die Systemwerte in der Menüleiste an, öffnen Sie die Zustandsübersicht und gehen Sie die letzten 15 Minuten im Rückblick durch.',
    note:'Video ohne Ton mit Untertiteln und Screenshots der englischen App.',
    more:'Kapitel und Text zum Video',back:'Zurück zu Silivue',chapters:'Videokapitel',
    labels:['Menüleiste','CPU','Arbeitsspeicher','Netzwerk','Speicherplatz','Systemzustand','Leistungsrückblick'],
    cues:[
      'Öffnen Sie Silivue in der Menüleiste für vier aktuelle Messwerte.',
      'Vergleichen Sie CPU-Zeit für Benutzer, System und Leerlauf.',
      'Prüfen Sie neben der RAM-Belegung auch den Speicherdruck.',
      'Vergleichen Sie die aktuellen Upload- und Downloadraten.',
      'Sehen Sie nach, wie viel Speicherplatz noch frei ist.',
      'Wählen Sie zwischen den letzten 24 Stunden und sieben Tagen.',
      'Der Rückblick zeigt die Belastung der letzten 15 Minuten.'
    ],
    items:[
      ['Wie sehe ich die CPU-Auslastung in der Menüleiste?', 'Klicken Sie auf Silivue, um den aktuellen Wert zu sehen. Wählen Sie unter „Mehr“ den Bereich „CPU“. Vergleichen Sie die Anteile für Benutzer, System und Leerlauf. Der Verlauf zeigt, wie lange eine hohe Last angehalten hat.', 'CPU-Anteile für Benutzer, System und Leerlauf sowie Anzahl der Kerne'],
      ['Brauche ich bei hoher RAM-Belegung mehr Arbeitsspeicher?', 'macOS nutzt freien Arbeitsspeicher als Cache. Achten Sie daher auch auf den Speicherdruck. Bleibt er hoch und reagiert Ihr Mac langsam, prüfen Sie die Prozesse unter „Speicher“ in der Aktivitätsanzeige.', 'Warnung zum Speicherdruck mit Hinweis auf die Swap-Nutzung'],
      ['Warum liegt die Downloadrate unter der gebuchten Geschwindigkeit?', 'Silivue zeigt, wie viele Daten gerade übertragen werden. Zwischen Downloads kann der Wert fast auf null fallen. Starten Sie einen Download und beobachten Sie die Änderung. Ein separater Speedtest misst die Leistung Ihres Anschlusses.', 'Aktuelle Upload- und Downloadraten in KB/s'],
      ['Wo sehe ich den freien Speicherplatz?', 'Öffnen Sie unter „Mehr“ den Bereich „Speicher“. Rechts unter dem Balken steht, wie viel Platz noch frei ist. Das hilft vor großen Downloads oder Systemupdates.', '87 % belegt und 28,36 GB freier Speicherplatz'],
      ['Wie vergleiche ich die letzten 24 Stunden mit der letzten Woche?', 'Wechseln Sie in der Zustandsübersicht zwischen 24 Stunden und 7 Tagen. Vergleichen Sie Mittel- und Spitzenwerte und prüfen Sie die Zeitleiste auf wiederkehrende Warnungen. Per CSV-Export speichern Sie den gewählten Zeitraum lokal.', 'Zeitraumauswahl und CSV-Export in der Zustandsübersicht'],
      ['Mein Mac war gerade langsam. Was ist passiert?', 'Öffnen Sie den Rückblick, um die lokalen Messwerte der letzten 15 Minuten zu prüfen. Eine Warnung vor hohem Speicherdruck kann einen Hinweis geben. Die aufgeführten Apps belegen keine Ursache. In der Aktivitätsanzeige können Sie einzelne Prozesse prüfen.', 'Rückblick mit Warnung vor kritischem Speicherdruck']
    ]
  }
};
