import { WEDDING_CONFIG } from '../config/wedding';
import { GuestSharedMember } from '../config/brideSidePeople';
import { getBrideFriendsWishes, getBrideFamilyWishes } from '../config/brideSideWishes';
import {
  DuaWishExportRow,
  ExcelSheetData,
  buildXlsxBytes,
  downloadXlsxWorkbook,
} from './excelExport';

export const WEDDING_EXCEL_FILENAME = 'Athiba_Nasreen_Mohamed_Faizee_Duas_Wishes.xlsx';

export function buildWeddingWishesSheets(
  duaEntries: DuaWishExportRow[],
  sharedGuestMembers: GuestSharedMember[] = []
): ExcelSheetData[] {
  const groom = WEDDING_CONFIG.couple.groom;
  const bride = WEDDING_CONFIG.couple.bride;

  const combinedGuestRows: (string | number)[][] = [
    ...duaEntries.map((entry, idx) => [
      idx + 1,
      entry.submittedAt,
      entry.author,
      entry.duaTitle,
      entry.duaText,
      entry.message || '—',
      entry.source,
    ]),
    ...sharedGuestMembers.map((member, idx) => [
      duaEntries.length + idx + 1,
      new Date(member.sharedAt).toLocaleString(),
      member.name,
      "Bride's Table Guest Blessing",
      "—",
      member.wish,
      'Seated Banquet Table',
    ]),
  ];

  const friendsWishes = getBrideFriendsWishes(groom, bride);
  const familyWishes = getBrideFamilyWishes(groom, bride);

  const brideSideRows: (string | number)[][] = [
    ...friendsWishes.map((m, idx) => [
      idx + 1,
      m.name,
      "Bride's Friends",
      m.relationship,
      m.heartWish,
    ]),
    ...familyWishes.map((m, idx) => [
      friendsWishes.length + idx + 1,
      m.name,
      "Bride's Family",
      m.relationship,
      m.heartWish,
    ]),
  ];

  return [
    {
      name: 'Guest Duas & Messages',
      headers: [
        'No.',
        'Submitted At',
        'Guest Name',
        'Selected Du’a Title',
        'Du’a / Blessing',
        'Personal Message for Couple',
        'Source',
      ],
      rows:
        combinedGuestRows.length > 0
          ? combinedGuestRows
          : [
              [
                1,
                WEDDING_CONFIG.schedule.weddingDate,
                'Sample Entry',
                'Sunnah Nikah Blessing',
                "BarakAllahu laka wa baraka 'alayka wa jama'a baynakuma fee khayr",
                `Warmest du'as and blessings for ${bride} & ${groom} on December 15, 2026!`,
                'Template',
              ],
            ],
      colWidths: [8, 24, 24, 34, 46, 54, 22],
    },
    {
      name: 'Friends & Family Wishes',
      headers: ['No.', 'Name', 'Group', 'Relationship', `Heartfelt Wish for ${bride} & ${groom}`],
      rows: brideSideRows,
      colWidths: [8, 18, 20, 16, 80],
    },
  ];
}

export function buildWeddingExcelBytes(
  duaEntries: DuaWishExportRow[],
  sharedGuestMembers: GuestSharedMember[] = []
): Uint8Array {
  return buildXlsxBytes(buildWeddingWishesSheets(duaEntries, sharedGuestMembers));
}

export function downloadWeddingExcelSheet(
  duaEntries: DuaWishExportRow[],
  sharedGuestMembers: GuestSharedMember[] = []
): void {
  downloadXlsxWorkbook(
    WEDDING_EXCEL_FILENAME,
    buildWeddingWishesSheets(duaEntries, sharedGuestMembers)
  );
}
