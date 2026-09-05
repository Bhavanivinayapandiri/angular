import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { ErrorComponent } from './error/error.component';
import { LoginComponent } from './login/login.component';
import { OnlyonnetflixComponent } from './navigatingcomponents/onlyonnetflix/onlyonnetflix.component';
import { FaqComponent } from './navigatingcomponents/faq/faq.component';
import { AccountComponent } from './navigatingcomponents/account/account.component';
import { InvestorrelationComponent } from './navigatingcomponents/investorrelation/investorrelation.component';
import { WaystowatchComponent } from './navigatingcomponents/waystowatch/waystowatch.component';
import { PrivacyComponent } from './navigatingcomponents/privacy/privacy.component';
import { CorporateinformationComponent } from './navigatingcomponents/corporateinformation/corporateinformation.component';
import { SpeedtestComponent } from './navigatingcomponents/speedtest/speedtest.component';
import { HelpcentreComponent } from './navigatingcomponents/helpcentre/helpcentre.component';
import { MediacentreComponent } from './navigatingcomponents/mediacentre/mediacentre.component';
import { JobsComponent } from './navigatingcomponents/jobs/jobs.component';
import { TermsofuseComponent } from './navigatingcomponents/termsofuse/termsofuse.component';
import { NavigatingcomponentscookiepreferencesComponent } from './navigatingcomponentscookiepreferences/navigatingcomponentscookiepreferences.component';
import { ContactusComponent } from './navigatingcomponents/contactus/contactus.component';
import { LegalnoticesComponent } from './navigatingcomponents/legalnotices/legalnotices.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { HeroSectionComponent } from './navigatingcomponents/onlyonnetflix/hero-section/hero-section.component';
import { YourNextSetionComponent } from './navigatingcomponents/onlyonnetflix/your-next-setion/your-next-setion.component';
import { MadeInIndaSectionComponent } from './navigatingcomponents/onlyonnetflix/onlyonnetflix/made-in-inda-section/made-in-inda-section.component';
import { MadeInIndiaComponent } from './navigatingcomponents/onlyonnetflix/made-in-india/made-in-india.component';
import { KDramaComponent } from './navigatingcomponents/onlyonnetflix/k-drama/k-drama.component';
import { AnimeComponent } from './navigatingcomponents/onlyonnetflix/anime/anime.component';
import { UsTvDramaComponent } from './navigatingcomponents/onlyonnetflix/us-tv-drama/us-tv-drama.component';
import { NewOnNetflixComponent } from './navigatingcomponents/onlyonnetflix/new-on-netflix/new-on-netflix.component';
import { ActionThrillersComponent } from './navigatingcomponents/onlyonnetflix/action-thrillers/action-thrillers.component';
import { TvDramediesComponent } from './navigatingcomponents/onlyonnetflix/tv-dramedies/tv-dramedies.component';
import { InternationalTvShowsComponent } from './navigatingcomponents/onlyonnetflix/international-tv-shows/international-tv-shows.component';
import { SuspensefulMoviesComponent } from './navigatingcomponents/onlyonnetflix/suspenseful-movies/suspenseful-movies.component';
import { FanstasyTvShowsComponent } from './navigatingcomponents/onlyonnetflix/fanstasy-tv-shows/fanstasy-tv-shows.component';

@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    ErrorComponent,
    LoginComponent,
    OnlyonnetflixComponent,
    FaqComponent,
    AccountComponent,
    InvestorrelationComponent,
    WaystowatchComponent,
    PrivacyComponent,
    CorporateinformationComponent,
    SpeedtestComponent,
    HelpcentreComponent,
    MediacentreComponent,
    JobsComponent,
    TermsofuseComponent,
    NavigatingcomponentscookiepreferencesComponent,
    ContactusComponent,
    LegalnoticesComponent,
    NavbarComponent,
    FooterComponent,
    HeroSectionComponent,
    YourNextSetionComponent,
    MadeInIndaSectionComponent,
    MadeInIndiaComponent,
    KDramaComponent,
    AnimeComponent,
    UsTvDramaComponent,
    NewOnNetflixComponent,
    ActionThrillersComponent,
    TvDramediesComponent,
    InternationalTvShowsComponent,
    SuspensefulMoviesComponent,
    FanstasyTvShowsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
