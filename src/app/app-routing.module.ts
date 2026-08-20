import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { LoginComponent } from './login/login.component';
import { ErrorComponent } from './error/error.component';
import { OnlyonnetflixComponent } from './navigatingcomponents/onlyonnetflix/onlyonnetflix.component';
import { AccountComponent } from './navigatingcomponents/account/account.component';
import { ContactusComponent } from './navigatingcomponents/contactus/contactus.component';
import { CorporateinformationComponent } from './navigatingcomponents/corporateinformation/corporateinformation.component';
import { FaqComponent } from './navigatingcomponents/faq/faq.component';
import { HelpcentreComponent } from './navigatingcomponents/helpcentre/helpcentre.component';
import { InvestorrelationComponent } from './navigatingcomponents/investorrelation/investorrelation.component';
import { JobsComponent } from './navigatingcomponents/jobs/jobs.component';
import { LegalnoticesComponent } from './navigatingcomponents/legalnotices/legalnotices.component';
import { MediacentreComponent } from './navigatingcomponents/mediacentre/mediacentre.component';
import { PrivacyComponent } from './navigatingcomponents/privacy/privacy.component';
import { SpeedtestComponent } from './navigatingcomponents/speedtest/speedtest.component';

const routes: Routes = [
  {path:'',component:WelcomeComponent},
  {path:'onlyonnetflix',component:OnlyonnetflixComponent},
  {path:'account',component:AccountComponent},
  {path:'contactus',component:ContactusComponent},
  {path:'corporateinformation',component:CorporateinformationComponent},
  {path:'faq',component:FaqComponent},
  {path:'helpcentre',component:HelpcentreComponent},
  {path:'investorrelaton',component:InvestorrelationComponent},
  {path:'jobs',component:JobsComponent},
  {path:'legalnotices',component:LegalnoticesComponent},
  {path:'mediacentre',component:MediacentreComponent},
  {path:'privacy',component:PrivacyComponent},
  {path:'speedtest',component:SpeedtestComponent},
  {path:'**',component:ErrorComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
