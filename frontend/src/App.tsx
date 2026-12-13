import { lazy, Suspense, type ComponentType } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Spinner } from './components/common/States';
import { Layout } from './components/layout/Layout';
import { RankingAnalytics } from './components/ranking/RankingAnalytics';
import { AuthProvider } from './hooks/useAuth';
import { MemberProvider } from './hooks/useMember';
import { CompareProvider } from './hooks/useCompare';
import { BOARDING_LANDINGS } from './content/boardingLandings';

/**
 * Each page is downloaded when it is first visited, so a parent opening one school profile on a phone does not also
 * download the code (and chart/map libraries) of every other page.
 */
function page<M>(load: () => Promise<M>, name: keyof M) {
  return lazy(() => load().then((m) => ({ default: m[name] as unknown as ComponentType })));
}
const directory = () => import('./pages/DirectoryPages');
const info = () => import('./pages/InfoPages');
const HomePage = page(() => import('./pages/HomePage'), 'HomePage');
const SchoolsPage = page(directory, 'SchoolsPage');
const StatesPage = page(directory, 'StatesPage');
const CitiesPage = page(directory, 'CitiesPage');
const StatePage = page(directory, 'StatePage');
const NetworkPage = page(directory, 'NetworkPage');
const SavedSchoolsPage = page(directory, 'SavedSchoolsPage');
const BoardPage = page(directory, 'BoardPage');
const SchoolTypePage = page(directory, 'SchoolTypePage');
const StagePage = page(directory, 'StagePage');
const SchoolDetailPage = page(() => import('./pages/SchoolDetailPage'), 'SchoolDetailPage');
const ComparePage = page(() => import('./pages/ComparePage'), 'ComparePage');
const AdmissionsPage = page(() => import('./pages/AdmissionsPages'), 'AdmissionsPage');
const NotificationsPage = page(() => import('./pages/AdmissionsPages'), 'NotificationsPage');
const AdmissionGuidePage = page(() => import('./pages/AdmissionsPages'), 'AdmissionGuidePage');
const FeeCalculatorPage = page(() => import('./pages/FeeCalculatorPage'), 'FeeCalculatorPage');
const NearbyPage = page(() => import('./pages/NearbyPage'), 'NearbyPage');
const BoardingPage = page(() => import('./pages/BoardingDirectoryPage'), 'BoardingPage');
const BoardingSchoolPage = page(() => import('./pages/BoardingPages'), 'BoardingSchoolPage');
const ExamsPage = page(() => import('./pages/ExamPages'), 'ExamsPage');
const ExamGuidePage = page(() => import('./pages/ExamPages'), 'ExamGuidePage');
const JnvstPrepPage = page(() => import('./pages/JnvstPrepPage'), 'JnvstPrepPage');
const MentalAbilityPage = page(() => import('./pages/MentalAbilityPage'), 'MentalAbilityPage');
const JnvstAnswerKeyPage = page(() => import('./pages/JnvstAnswerKeyPage'), 'JnvstAnswerKeyPage');
const JnvstAnswerKeySetsPage = page(() => import('./pages/JnvstAnswerKeySetsPage'), 'JnvstAnswerKeySetsPage');
const JnvstAnswerKeySetRedirect = page(() => import('./pages/JnvstAnswerKeySetsPage'), 'JnvstAnswerKeySetRedirect');
const AisseePrepPage = page(() => import('./pages/AisseePrepPage'), 'AisseePrepPage');
const NetarhatPrepPage = page(() => import('./pages/NetarhatPrepPage'), 'NetarhatPrepPage');
const NetarhatAnswerKeyPage = page(() => import('./pages/NetarhatAnswerKeyPage'), 'NetarhatAnswerKeyPage');
const RmsPrepPage = page(() => import('./pages/RmsPrepPage'), 'RmsPrepPage');
const ExamFinderPage = page(() => import('./pages/ExamToolsPages'), 'ExamFinderPage');
const ExamCalendarPage = page(() => import('./pages/ExamToolsPages'), 'ExamCalendarPage');
const ExamClassPage = page(() => import('./pages/ExamHubPages'), 'ExamClassPage');
const ExamStatePage = page(() => import('./pages/ExamHubPages'), 'ExamStatePage');
const ExamSyllabusPage = page(() => import('./pages/ExamHubPages'), 'ExamSyllabusPage');
const ExamResourcesPage = page(() => import('./pages/ExamResourcesPage'), 'ExamResourcesPage');
const PracticeListPage = page(() => import('./pages/PracticePages'), 'PracticeListPage');
const OlympiadPage = page(() => import('./pages/PracticePages'), 'OlympiadPage');
const PracticeTestPage = page(() => import('./pages/PracticePages'), 'PracticeTestPage');
const PracticeAttemptPage = page(() => import('./pages/PracticePages'), 'PracticeAttemptPage');
const PracticePaperPage = page(() => import('./pages/PracticePaperPage'), 'PracticePaperPage');
const PracticeSessionPage = page(() => import('./pages/PracticePages'), 'PracticeSessionPage');
const PracticeProgressPage = page(() => import('./pages/PracticeProgressPage'), 'PracticeProgressPage');
const LeaderboardPage = page(() => import('./pages/LeaderboardPage'), 'LeaderboardPage');
const OlympiadLeaderboardPage = page(() => import('./pages/LeaderboardPage'), 'OlympiadLeaderboardPage');
const AchievementsPage = page(() => import('./pages/AchievementsPage'), 'AchievementsPage');
const ChallengesPage = page(() => import('./pages/ChallengePages'), 'ChallengesPage');
const ChallengeDetailPage = page(() => import('./pages/ChallengePages'), 'ChallengeDetailPage');
const ChallengeTakePage = page(() => import('./pages/ChallengePages'), 'ChallengeTakePage');
const MethodologyPage = page(() => import('./pages/MethodologyPage'), 'MethodologyPage');
const RankingsPage = page(() => import('./pages/RankingsPage'), 'RankingsPage');
const rankingPages = () => import('./pages/RankingHubPage');
const RankingsHomePage = page(() => import('./pages/RankingsHome'), 'RankingsHomePage');
const RankingStatesPage = page(rankingPages, 'RankingStatesPage');
const RankingSlugPage = page(rankingPages, 'RankingSlugPage');
const BoardRankingsPage = page(rankingPages, 'BoardRankingsPage');
const GovernmentBoardingPage = page(rankingPages, 'GovernmentBoardingPage');
const RankingPlaceRedirect = page(rankingPages, 'RankingPlaceRedirect');
const BoardingLandingPage = lazy(() => import('./pages/BoardingLandingPage').then((m) => ({ default: m.BoardingLandingPage })));
const PlaceRedirect = lazy(() => import('./pages/PlaceRedirect').then((m) => ({ default: m.PlaceRedirect })));
const ReviewsPage = page(() => import('./pages/ReviewsPage'), 'ReviewsPage');
const UpdatesPage = page(() => import('./pages/UpdatesPage'), 'UpdatesPage');
const JobsPage = page(() => import('./pages/NoticePages'), 'JobsPage');
const JobNoticePage = page(() => import('./pages/NoticePages'), 'JobNoticePage');
const AdmissionNoticePage = page(() => import('./pages/NoticePages'), 'AdmissionNoticePage');
const AboutPage = page(info, 'AboutPage');
const business = () => import('./pages/BusinessPages');
const AdvertisePage = page(business, 'AdvertisePage');
const ClaimSchoolPage = page(business, 'ClaimSchoolPage');
const ContactPage = page(() => import('./pages/ContactPage'), 'ContactPage');
const PrivacyPage = page(info, 'PrivacyPage');
const TermsPage = page(info, 'TermsPage');
const account = () => import('./pages/AccountPages');
const SignInPage = page(account, 'SignInPage');
const BlogListPage = page(() => import('./pages/BlogPages'), 'BlogListPage');
const BlogPostPage = page(() => import('./pages/BlogPages'), 'BlogPostPage');
const BlogCategoryPage = page(() => import('./pages/BlogPages'), 'BlogCategoryPage');
const AccountPage = page(account, 'AccountPage');
const DisclaimerPage = page(info, 'DisclaimerPage');
const EditorialPolicyPage = page(info, 'EditorialPolicyPage');
const CorrectionsPolicyPage = page(info, 'CorrectionsPolicyPage');
const DataDeletionPage = page(info, 'DataDeletionPage');
const NotFoundPage = page(info, 'NotFoundPage');
const SuggestUpdatePage = page(() => import('./pages/SuggestUpdatePage'), 'SuggestUpdatePage');
const FindSchoolPage = page(() => import('./pages/FindSchoolPage'), 'FindSchoolPage');

// Admin screens (and the form library they use) are only downloaded by administrators.
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));
const AdminCoveragePage = lazy(() => import('./pages/admin/AdminCoveragePage').then((m) => ({ default: m.AdminCoveragePage })));
const AdminSchoolsPage = lazy(() => import('./pages/admin/AdminSchoolsPage').then((m) => ({ default: m.AdminSchoolsPage })));
const AdminSchoolEditorPage = lazy(() => import('./pages/admin/AdminSchoolEditorPage').then((m) => ({ default: m.AdminSchoolEditorPage })));
const AdminFacilityVerificationPage = lazy(() => import('./pages/admin/AdminFacilityVerificationPage').then((m) => ({ default: m.AdminFacilityVerificationPage })));
const AdminImagesPage = lazy(() => import('./pages/admin/AdminImagesPage').then((m) => ({ default: m.AdminImagesPage })));
const AdminExternalRankingsPage = lazy(() => import('./pages/admin/AdminExternalRankingsPage').then((m) => ({ default: m.AdminExternalRankingsPage })));
const AdminDocumentsPage = lazy(() => import('./pages/admin/AdminDocumentsPage').then((m) => ({ default: m.AdminDocumentsPage })));
const AdminDuplicatesPage = lazy(() => import('./pages/admin/AdminDuplicatesPage').then((m) => ({ default: m.AdminDuplicatesPage })));
const AdminImportPage = lazy(() => import('./pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminImportPage })));
const AdminReviewsPage = lazy(() => import('./pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminReviewsPage })));
const AdminRankingPage = lazy(() => import('./pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminRankingPage })));
const AdminSubmissionsPage = lazy(() => import('./pages/admin/AdminSubmissionsPage').then((m) => ({ default: m.AdminSubmissionsPage })));
const AdminExamsPage = lazy(() => import('./pages/admin/AdminExamsPage').then((m) => ({ default: m.AdminExamsPage })));
const AdminPracticePage = lazy(() => import('./pages/admin/AdminPracticePage').then((m) => ({ default: m.AdminPracticePage })));
const AdminChallengesPage = lazy(() => import('./pages/admin/AdminChallengesPage').then((m) => ({ default: m.AdminChallengesPage })));
const AdminModerationPage = lazy(() => import('./pages/admin/AdminModerationPage').then((m) => ({ default: m.AdminModerationPage })));
const AdminContactPage = lazy(() => import('./pages/admin/AdminContactPage').then((m) => ({ default: m.AdminContactPage })));
const AdminEnquiriesPage = lazy(() => import('./pages/admin/AdminEnquiriesPage').then((m) => ({ default: m.AdminEnquiriesPage })));
const AdminBlogPage = lazy(() => import('./pages/admin/AdminBlogPage').then((m) => ({ default: m.AdminBlogPage })));
const AdminAuditPage = lazy(() => import('./pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminAuditPage })));
const AdminUpdatesPage = lazy(() => import('./pages/admin/AdminUpdatesPage').then((m) => ({ default: m.AdminUpdatesPage })));

/** /exam-preparation/... is another name for /exams/...: the rest of the address and its query are kept. */
/** The old page of published rankings: its contents now live on the main ranking pages. */
function PublishedRankingsRedirect() {
  const { search } = useLocation();
  return <Navigate to={new URLSearchParams(search).get('kind') === 'GREEN' ? '/rankings?green=1' : '/rankings'} replace />;
}

/** Each board had its own address; they are now tabs of one page. */
function BoardRankingRedirect() {
  const { code = '' } = useParams();
  return <Navigate to={`/rankings/boards?board=${code.toUpperCase()}`} replace />;
}

/** /boarding-schools/... is another name for the boarding directory at /boarding/... (nginx answers it with a 301). */
function BoardingSchoolsRedirect() {
  const rest = useParams()['*'] ?? '';
  const { search } = useLocation();
  return <Navigate to={`/boarding${rest ? `/${rest}` : ''}${search}`} replace />;
}

function ExamPreparationRedirect() {
  const rest = useParams()['*'] ?? '';
  const { search } = useLocation();
  return <Navigate to={`/exams${rest ? `/${rest}` : ''}${search}`} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <MemberProvider>
        <CompareProvider>
          <Suspense fallback={<Spinner />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="schools" element={<SchoolsPage />} />
              <Route path="schools/:slug" element={<SchoolDetailPage />} />
              <Route path="schools/:state/:place" element={<PlaceRedirect />} />
              <Route path="states" element={<StatesPage />} />
              <Route path="cities" element={<CitiesPage />} />
              <Route path="states/:state" element={<StatePage />} />
              <Route path="states/:state/:district" element={<StatePage />} />
              <Route path="states/:state/city/:city" element={<StatePage />} />
              <Route path="network/:network" element={<NetworkPage />} />
              <Route path="saved" element={<SavedSchoolsPage />} />
              <Route element={<RankingAnalytics />}>
                <Route path="rankings" element={<RankingsHomePage />} />
                <Route path="rankings/states" element={<RankingStatesPage />} />
                <Route path="rankings/boards" element={<BoardRankingsPage />} />
                <Route path="rankings/government-boarding" element={<GovernmentBoardingPage />} />
                <Route path="rankings/score" element={<RankingsPage />} />
                <Route path="rankings/methodology" element={<MethodologyPage />} />
                {/* /rankings/{directory view}-schools and /rankings/best-schools-in-{place}; fixed /rankings/... routes match first. */}
                <Route path="rankings/:page" element={<RankingSlugPage />} />
              </Route>
              <Route path="rankings/india" element={<Navigate to="/rankings" replace />} />
              <Route path="rankings/state/:slug" element={<RankingPlaceRedirect />} />
              <Route path="rankings/city/:slug" element={<RankingPlaceRedirect />} />
              <Route path="rankings/board/:code" element={<BoardRankingRedirect />} />
              <Route path="rankings/government" element={<Navigate to="/rankings/government-boarding" replace />} />
              <Route path="rankings/boarding" element={<Navigate to="/rankings/government-boarding?tab=boarding" replace />} />
              <Route path="rankings/green" element={<Navigate to="/rankings?green=1" replace />} />
              <Route path="rankings/special/:topic" element={<Navigate to="/rankings" replace />} />
              <Route path="rankings/published" element={<PublishedRankingsRedirect />} />
              <Route path="rankings/compare" element={<Navigate to="/compare" replace />} />
              <Route path="admissions" element={<AdmissionsPage />} />
              <Route path="admissions/notifications" element={<NotificationsPage />} />
              <Route path="admissions/guide" element={<AdmissionGuidePage />} />
              <Route path="admissions/:slug" element={<AdmissionNoticePage />} />
              <Route path="jobs" element={<JobsPage />} />
              <Route path="jobs/:slug" element={<JobNoticePage />} />
              <Route path="fees" element={<FeeCalculatorPage />} />
              <Route path="compare" element={<ComparePage />} />
              <Route path="compare-schools" element={<Navigate to="/compare" replace />} />
              <Route path="nearby" element={<NearbyPage />} />
              <Route path="boarding" element={<BoardingPage />} />
              {BOARDING_LANDINGS.map((l) => (
                <Route key={l.slug} path={`boarding/${l.slug}`} element={<BoardingLandingPage slug={l.slug} />} />
              ))}
              <Route path="boarding/:slug" element={<BoardingSchoolPage />} />
              <Route path="exams" element={<ExamsPage />} />
              <Route path="exams/finder" element={<ExamFinderPage />} />
              <Route path="exams/calendar" element={<ExamCalendarPage />} />
              <Route path="exams/class/:n" element={<ExamClassPage />} />
              <Route path="exams/state/:slug" element={<ExamStatePage />} />
              <Route path="exams/netarhat-entrance" element={<Navigate to="/exams/netarhat" replace />} />
              <Route path="exam-preparation/*" element={<ExamPreparationRedirect />} />
              <Route path="boarding-schools/*" element={<BoardingSchoolsRedirect />} />
              <Route path="exams/syllabus" element={<ExamSyllabusPage />} />
              <Route path="exams/resources" element={<ExamResourcesPage />} />
              <Route path="exams/practice" element={<PracticeListPage />} />
              {/* One route for the Olympiad page and each class's page, so choosing a class keeps the page in place. */}
              <Route path="exams/olympiad/:classSlug?" element={<OlympiadPage />} />
              <Route path="exams/practice/session" element={<PracticeSessionPage />} />
              <Route path="exams/practice/progress" element={<PracticeProgressPage />} />
              <Route path="exams/leaderboard" element={<LeaderboardPage />} />
              <Route path="exams/leaderboard/olympiad" element={<OlympiadLeaderboardPage />} />
              <Route path="exams/achievements" element={<AchievementsPage />} />
              <Route path="exams/challenges" element={<ChallengesPage />} />
              <Route path="exams/challenges/:slug" element={<ChallengeDetailPage />} />
              <Route path="exams/challenges/:slug/take" element={<ChallengeTakePage />} />
              <Route path="exams/practice/attempts/:id" element={<PracticeAttemptPage />} />
              <Route path="exams/practice/:slug" element={<PracticeTestPage />} />
              <Route path="exams/practice/:slug/paper" element={<PracticePaperPage />} />
              <Route path="exams/jnvst" element={<JnvstPrepPage />} />
              <Route path="exams/jnvst/mental-ability" element={<MentalAbilityPage />} />
              <Route path="exams/jnvst/answer-key-2027" element={<JnvstAnswerKeyPage />} />
              <Route path="exams/jnvst/2027-answer-keys" element={<JnvstAnswerKeySetsPage />} />
              <Route path="exams/jnvst/2027-answer-keys/:set" element={<JnvstAnswerKeySetRedirect />} />
              <Route path="exams/aissee" element={<AisseePrepPage />} />
              <Route path="exams/netarhat" element={<NetarhatPrepPage />} />
              <Route path="exams/netarhat/2026-27-answer-key" element={<NetarhatAnswerKeyPage />} />
              <Route path="exams/rms" element={<RmsPrepPage />} />
              <Route path="exams/:slug/guide" element={<ExamGuidePage />} />
              <Route path="exams/:slug" element={<ExamGuidePage />} />
              <Route path="boards/:code" element={<BoardPage />} />
              <Route path="type/:type" element={<SchoolTypePage />} />
              <Route path="type/:type/:kind" element={<SchoolTypePage />} />
              <Route path="stages/:stage" element={<StagePage />} />
              <Route path="reviews" element={<ReviewsPage />} />
              <Route path="updates" element={<UpdatesPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="advertise" element={<AdvertisePage />} />
              <Route path="claim-school" element={<ClaimSchoolPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="suggest" element={<SuggestUpdatePage />} />
              <Route path="find" element={<FindSchoolPage />} />
              <Route path="privacy" element={<PrivacyPage />} />
              <Route path="privacy-policy" element={<Navigate to="/privacy" replace />} />
              <Route path="terms" element={<TermsPage />} />
              <Route path="terms-of-service" element={<Navigate to="/terms" replace />} />
              <Route path="terms-and-conditions" element={<Navigate to="/terms" replace />} />
              <Route path="editorial-policy" element={<EditorialPolicyPage />} />
              <Route path="corrections-policy" element={<CorrectionsPolicyPage />} />
              <Route path="data-deletion" element={<DataDeletionPage />} />
              <Route path="signin" element={<SignInPage />} />
              <Route path="blog" element={<BlogListPage />} />
              <Route path="blog/:slug" element={<BlogPostPage />} />
              <Route path="blog/category/:slug" element={<BlogCategoryPage />} />
              <Route path="account" element={<AccountPage />} />
              <Route path="disclaimer" element={<DisclaimerPage />} />
              <Route path="admin/login" element={<AdminLoginPage />} />
              <Route path="admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="coverage" element={<AdminCoveragePage />} />
                <Route path="schools" element={<AdminSchoolsPage />} />
                <Route path="schools/:id" element={<AdminSchoolEditorPage />} />
                <Route path="facility-verification" element={<AdminFacilityVerificationPage />} />
                <Route path="images" element={<AdminImagesPage />} />
                <Route path="import" element={<AdminImportPage />} />
                <Route path="submissions" element={<AdminSubmissionsPage />} />
                <Route path="exams" element={<AdminExamsPage />} />
                <Route path="practice" element={<AdminPracticePage />} />
                <Route path="challenges" element={<AdminChallengesPage />} />
                <Route path="moderation" element={<AdminModerationPage />} />
                <Route path="contact" element={<AdminContactPage />} />
                <Route path="enquiries" element={<AdminEnquiriesPage />} />
                <Route path="blog" element={<AdminBlogPage />} />
                <Route path="updates" element={<AdminUpdatesPage />} />
                <Route path="reviews" element={<AdminReviewsPage />} />
                <Route path="rankings" element={<AdminRankingPage />} />
                <Route path="external-rankings" element={<AdminExternalRankingsPage />} />
                <Route path="documents" element={<AdminDocumentsPage />} />
                <Route path="duplicates" element={<AdminDuplicatesPage />} />
                <Route path="audit" element={<AdminAuditPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
          </Suspense>
        </CompareProvider>
      </MemberProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
