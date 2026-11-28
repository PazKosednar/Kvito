import { createBrowserRouter } from "react-router";
import { LoginPage } from "@/auth/LoginPage";
import { ProtectedRoute } from "@/auth/ProtectedRoute";
import { ROUTES } from "@/constants";
import { ChargeFormPage } from "@/features/charges/ChargeFormPage";
import { ChargePage } from "@/features/charges/ChargePage";
import { ChargesTab } from "@/features/charges/ChargesTab";
import { UpnTestPage } from "@/features/charges/UpnTestPage";
import { AcceptInvitePage } from "@/features/invitations/AcceptInvitePage";
import { BankImportPage } from "@/features/bank/BankImportPage";
import { PaymentsPage } from "@/features/payments/PaymentsPage";
import { ContractTab } from "@/features/contract/ContractTab";
import { CostsPage } from "@/features/contract/CostsPage";
import { DepositReturnPage } from "@/features/contract/DepositReturnPage";
import { SettlementPage } from "@/features/contract/SettlementPage";
import { IssueFormPage } from "@/features/issues/IssueFormPage";
import { IssuePage } from "@/features/issues/IssuePage";
import { IssuesTab } from "@/features/issues/IssuesTab";
import { MessagesTab } from "@/features/messages/MessagesTab";
import { DocumentsTab } from "@/features/documents/DocumentsTab";
import { HandoverComparePage } from "@/features/handover/HandoverComparePage";
import { HandoverPage } from "@/features/handover/HandoverPage";
import { HandoverTab } from "@/features/handover/HandoverTab";
import { MetersTab } from "@/features/meters/MetersTab";
import { PropertyFormPage } from "@/features/properties/PropertyFormPage";
import { PropertyPage } from "@/features/properties/PropertyPage";
import { UnitFormPage } from "@/features/properties/UnitFormPage";
import { UnitPage } from "@/features/properties/UnitPage";
import { ChangePasswordPage } from "@/features/account/ChangePasswordPage";
import { MyHistoryPage } from "@/features/account/MyHistoryPage";
import { AnnualSummaryPage } from "@/features/properties/AnnualSummaryPage";
import { ExpenseFormPage } from "@/features/taxes/ExpenseFormPage";
import { TaxesPage } from "@/features/taxes/TaxesPage";
import { BillingPage } from "@/features/billing/BillingPage";
import { CalendarPage } from "@/features/calendar/CalendarPage";
import { ProfitabilityPage } from "@/features/profitability/ProfitabilityPage";
import { ReferencePage } from "@/pages/ReferencePage";
import { PrivacyPage } from "@/features/account/PrivacyPage";
import { NotificationsPage } from "@/features/notifications/NotificationsPage";
import { InvitePage } from "@/features/tenancies/InvitePage";
import { TenancyDetailsTab } from "@/features/tenancies/TenancyDetailsTab";
import { TenancyFormPage } from "@/features/tenancies/TenancyFormPage";
import { TenancyLayout } from "@/features/tenancies/TenancyLayout";
import { AppShell } from "@/layout/AppShell";
import { RouteTitle } from "@/layout/RouteTitle";
import { HomePage } from "@/pages/HomePage";
import { LegalPage } from "@/pages/LegalPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { OnboardingPage } from "@/pages/OnboardingPage";

export const router = createBrowserRouter([
  {
    // Root: sets the tab title from the route `handle` (see RouteTitle).
    element: <RouteTitle />,
    children: [
      // Sign in and sign up: the same page, the tab follows the address (and the title follows the form).
      { path: ROUTES.login, element: <LoginPage /> },
      { path: ROUTES.register, element: <LoginPage /> },
      // Public: an invitation link must work before signing in.
      { path: "/povabilo/:token", element: <AcceptInvitePage />, handle: { title: "invite" } },
      // Public: a tenant's shared renting history.
      { path: "/referenca/:token", element: <ReferencePage />, handle: { title: "reference" } },
      // Public legal texts (linked from sign-up).
      { path: ROUTES.terms, element: <LegalPage doc="terms" />, handle: { title: "terms" } },
      { path: ROUTES.privacyPolicy, element: <LegalPage doc="privacy" />, handle: { title: "privacy" } },
      // Manual UPN QR test page: development only (the samples API is closed in production too).
      ...(import.meta.env.DEV ? [{ path: "/upn-test", element: <UpnTestPage />, handle: { title: "upnTest" } }] : []),
      {
        element: <ProtectedRoute />,
        children: [
          { path: ROUTES.onboarding, element: <OnboardingPage />, handle: { title: "onboarding" } },
          {
            element: <AppShell />,
            children: [
              { index: true, element: <HomePage />, handle: { title: "home" } },
              { path: "obvestila", element: <NotificationsPage />, handle: { title: "notifications" } },
              { path: "zasebnost", element: <PrivacyPage />, handle: { title: "privacySettings" } },
              { path: "geslo", element: <ChangePasswordPage />, handle: { title: "password" } },
              { path: "letni-povzetek", element: <AnnualSummaryPage />, handle: { title: "annual" } },
              { path: "davki", element: <TaxesPage />, handle: { title: "taxes" } },
              { path: "narocnina", element: <BillingPage />, handle: { title: "billing" } },
              { path: "koledar", element: <CalendarPage />, handle: { title: "calendar" } },
              { path: "donosnost", element: <ProfitabilityPage />, handle: { title: "profitability" } },
              { path: "davki/stroski/nov", element: <ExpenseFormPage />, handle: { title: "expenseNew" } },
              { path: "davki/stroski/:id", element: <ExpenseFormPage />, handle: { title: "expense" } },
              { path: "moj-zivljenjepis", element: <MyHistoryPage />, handle: { title: "history" } },
              { path: "izpisek", element: <BankImportPage />, handle: { title: "bankImport" } },
              { path: "placila", element: <PaymentsPage />, handle: { title: "payments" } },
              { path: "nepremicnine/nova", element: <PropertyFormPage />, handle: { title: "propertyNew" } },
              { path: "nepremicnine/:id", element: <PropertyPage />, handle: { title: "property" } },
              { path: "nepremicnine/:id/uredi", element: <PropertyFormPage />, handle: { title: "propertyEdit" } },
              { path: "enote/:id", element: <UnitPage />, handle: { title: "unit" } },
              { path: "enote/:id/uredi", element: <UnitFormPage />, handle: { title: "unitEdit" } },
              { path: "enote/:unitId/najem", element: <TenancyFormPage />, handle: { title: "tenancyNew" } },
              { path: "najemi/:id/uredi", element: <TenancyFormPage />, handle: { title: "tenancyEdit" } },
              { path: "najemi/:id/povabi", element: <InvitePage />, handle: { title: "tenancyInvite" } },
              {
                path: "najemi/:id",
                element: <TenancyLayout />,
                children: [
                  { index: true, element: <ChargesTab />, handle: { title: "charges" } },
                  { path: "obveznosti/nova", element: <ChargeFormPage />, handle: { title: "chargeNew" } },
                  { path: "obveznosti/:chargeId", element: <ChargePage />, handle: { title: "charge" } },
                  { path: "sporocila", element: <MessagesTab />, handle: { title: "messages" } },
                  { path: "pogodba", element: <ContractTab />, handle: { title: "contract" } },
                  { path: "pogodba/varscina", element: <DepositReturnPage />, handle: { title: "depositReturn" } },
                  { path: "pogodba/obracun/:settlementId", element: <SettlementPage />, handle: { title: "settlement" } },
                  { path: "pogodba/stroski", element: <CostsPage />, handle: { title: "costs" } },
                  { path: "okvare", element: <IssuesTab />, handle: { title: "issues" } },
                  { path: "okvare/nova", element: <IssueFormPage />, handle: { title: "issueNew" } },
                  { path: "okvare/:issueId", element: <IssuePage />, handle: { title: "issue" } },
                  { path: "stevci", element: <MetersTab />, handle: { title: "meters" } },
                  { path: "dokumenti", element: <DocumentsTab />, handle: { title: "documents" } },
                  { path: "primopredaja", element: <HandoverTab />, handle: { title: "handover" } },
                  { path: "primopredaja/primerjava", element: <HandoverComparePage />, handle: { title: "handoverCompare" } },
                  { path: "primopredaja/:handoverId", element: <HandoverPage />, handle: { title: "handover" } },
                  { path: "podatki", element: <TenancyDetailsTab />, handle: { title: "tenancyDetails" } },
                ],
              },
            ],
          },
        ],
      },
      { path: "*", element: <NotFoundPage />, handle: { title: "notFound" } },
    ],
  },
]);
