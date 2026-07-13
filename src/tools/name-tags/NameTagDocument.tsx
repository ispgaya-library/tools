import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
  Font,
} from '@react-pdf/renderer'
import { nameTagConfig } from './config'
import type { Attendee, NameTagSettings } from './useNameTags'

const FONT_SRC = `${typeof window !== 'undefined' ? window.location.origin : ''}${import.meta.env.BASE_URL}assets/OpenSans-VariableFont_wdth,wght.ttf`
const LOGO_SRC = `${typeof window !== 'undefined' ? window.location.origin : ''}${import.meta.env.BASE_URL}assets/ispgaya-logo.png`

Font.register({
  family: 'Open Sans',
  fonts: [
    { src: FONT_SRC, fontWeight: 400 },
    { src: FONT_SRC, fontWeight: 700 },
  ],
})

Font.registerHyphenationCallback((word) => [word])

const { pdf, colors } = nameTagConfig

const styles = StyleSheet.create({
  page: {
    width: pdf.pageWidthPt,
    height: pdf.pageHeightPt,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  tagContainer: {
    width: pdf.tagWidthPt,
    height: pdf.tagHeightPt,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.cuttingGuide,
    borderStyle: 'dashed',
    borderRadius: 0,
  },
  column: {
    width: pdf.halfWidthPt,
    height: pdf.tagHeightPt,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftWrapper: {
    width: 410,
    height: 155,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 0,
    paddingVertical: 0,
    transform: 'rotate(90deg)',
  },
  rightWrapper: {
    width: 410,
    height: 155,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 0,
    paddingVertical: 0,
    transform: 'rotate(-90deg)',
  },
  logoBox: {
    display: 'flex',
    justifyContent: 'flex-start',
    paddingTop: 4,
  },
  logoImage: {
    width: 130,
    height: 'auto',
  },
  attendeeBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    flex: 1,
    alignSelf: 'stretch',
    paddingLeft: 12,
  },
  attendeeName: {
    fontFamily: 'Open Sans',
    fontWeight: 800,
    fontSize: 26,
    color: colors.primaryText,
    marginBottom: 5,
    lineHeight: 1.15,
    textAlign: 'right',
  },
  attendeeRole: {
    fontFamily: 'Open Sans',
    fontWeight: 400,
    fontSize: 16,
    color: colors.secondaryText,
    lineHeight: 1.3,
    textAlign: 'right',
  },
  fauxBoldContainer: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    width: '100%',
  },
  fauxBoldOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    display: 'flex',
    flexDirection: 'column',
  },
  fauxBoldLayerX: {
    position: 'absolute',
    top: 0,
    right: -0.5,
  },
  fauxBoldLayerY: {
    position: 'absolute',
    top: 0.5,
    right: 0,
  },
  fauxBoldLayerXY: {
    position: 'absolute',
    top: 0.5,
    right: -0.5,
  },
  sloganBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    flex: 1,
    paddingTop: 40,
  },
  sloganText: {
    fontFamily: 'Open Sans',
    fontWeight: 800,
    fontSize: 24,
    color: colors.secondaryText,
    letterSpacing: 2.2,
    lineHeight: 1.4,
    opacity: 0.7,
  },
})

interface NameTagDocumentProps {
  attendees: Attendee[]
  settings?: NameTagSettings
}

interface FauxBoldTextProps {
  style: any
  children: string
}

function FauxBoldText({ style, children }: FauxBoldTextProps) {
  return (
    <View style={styles.fauxBoldContainer}>
      <Text style={style}>{children}</Text>
      <View style={styles.fauxBoldOverlay}>
        <Text style={[style, styles.fauxBoldLayerX]}>{children}</Text>
        <Text style={[style, styles.fauxBoldLayerY]}>{children}</Text>
        <Text style={[style, styles.fauxBoldLayerXY]}>{children}</Text>
      </View>
    </View>
  )
}

function getDynamicNameSize(name: string): number {
  const len = name.length
  if (len <= 15) return 26
  if (len <= 22) return 23
  if (len <= 30) return 20
  return 18
}

function getDynamicRoleSize(role: string): number {
  const len = role.length
  if (len <= 30) return 16
  if (len <= 50) return 14
  if (len <= 75) return 12.5
  return 11
}

export default function NameTagDocument({ attendees }: NameTagDocumentProps) {
  const pairs: Attendee[][] = []
  for (let i = 0; i < attendees.length; i += pdf.cardsPerPage) {
    pairs.push(attendees.slice(i, i + pdf.cardsPerPage))
  }

  return (
    <Document title="Name Tags — ISPGAYA">
      {pairs.map((pair, pageIndex) => (
        <Page
          key={pageIndex}
          size={[pdf.pageWidthPt, pdf.pageHeightPt]}
          style={styles.page}
        >
          {pair.map((attendee) => (
            <View key={attendee.id} style={styles.tagContainer}>
              <View style={styles.column}>
                <View style={styles.leftWrapper}>
                  <View style={styles.logoBox}>
                    <Image style={styles.logoImage} src={LOGO_SRC} />
                  </View>
                  <View style={styles.attendeeBlock}>
                    <FauxBoldText
                      style={[
                        styles.attendeeName,
                        { fontSize: getDynamicNameSize(attendee.name) },
                      ]}
                    >
                      {attendee.name}
                    </FauxBoldText>
                    {attendee.role ? (
                      <Text
                        style={[
                          styles.attendeeRole,
                          { fontSize: getDynamicRoleSize(attendee.role) },
                        ]}
                      >
                        {attendee.role}
                      </Text>
                    ) : null}
                  </View>
                </View>
              </View>
              <View style={styles.column}>
                <View style={styles.rightWrapper}>
                  <View style={styles.logoBox}>
                    <Image style={styles.logoImage} src={LOGO_SRC} />
                  </View>
                  <View style={styles.sloganBlock}>
                    <Text style={styles.sloganText}>{"ONDE\nO FUTURO\nTE LEVA."}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </Page>
      ))}
    </Document>
  )
}
