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

let fontsRegistered = false

function ensureFontsRegistered() {
  if (fontsRegistered) return
  fontsRegistered = true

  Font.register({
    family: 'Open Sans',
    fonts: [
      { src: FONT_SRC, fontWeight: 400 },
      { src: FONT_SRC, fontWeight: 700 },
    ],
  })

  Font.registerHyphenationCallback((word) => [word])
}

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
  fauxBoldLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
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
  const textStyle = [style, { width: '100%' }]
  return (
    <View style={styles.fauxBoldContainer}>
      <Text style={textStyle}>{children}</Text>
      <View style={[styles.fauxBoldLayer, { left: 0.4, top: 0 }]}>
        <Text style={textStyle}>{children}</Text>
      </View>
      <View style={[styles.fauxBoldLayer, { left: 0, top: 0.4 }]}>
        <Text style={textStyle}>{children}</Text>
      </View>
      <View style={[styles.fauxBoldLayer, { left: 0.4, top: 0.4 }]}>
        <Text style={textStyle}>{children}</Text>
      </View>
    </View>
  )
}

function getDynamicNameSize(name: string): number {
  const len = name.length
  const maxWordLen = Math.max(...name.split(/\s+/).map((w) => w.length))
  const wordBoundSize = maxWordLen > 14 ? Math.max(8, Math.floor((260 / (maxWordLen * 0.58)) * 10) / 10) : 26

  let lenBoundSize = 23
  if (len > 65) lenBoundSize = 11
  else if (len > 45) lenBoundSize = 13.5
  else if (len > 30) lenBoundSize = 16.5
  else if (len > 22) lenBoundSize = 19
  else if (len <= 15) lenBoundSize = 26

  return Math.min(wordBoundSize, lenBoundSize)
}

function getDynamicRoleSize(role: string): number {
  const len = role.length
  const maxWordLen = Math.max(...role.split(/\s+/).map((w) => w.length))
  const wordBoundSize = maxWordLen > 22 ? Math.max(7, Math.floor((260 / (maxWordLen * 0.55)) * 10) / 10) : 16

  let lenBoundSize = 16
  if (len > 75) lenBoundSize = 10
  else if (len > 50) lenBoundSize = 12
  else if (len > 30) lenBoundSize = 14

  return Math.min(wordBoundSize, lenBoundSize)
}

export default function NameTagDocument({ attendees }: NameTagDocumentProps) {
  ensureFontsRegistered()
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
