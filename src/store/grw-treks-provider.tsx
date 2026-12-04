import { Component, h, Host, Prop } from '@stencil/core';
import { getAllDataInStore } from 'services/grw-db.service';
import { getCities, getDistricts, getLabel, getTrekAccessibility, getTreksList, trekIsAvailableOffline } from 'services/treks.service';
import state from 'store/store';
import { Treks } from 'types/types';
import { durations, elevations, getCacheMode, imagesRegExp, lengths, setFilesFromStore } from 'utils/utils';

@Component({
  tag: 'grw-treks-provider',
  shadow: true,
})
export class GrwTreksProvider {
  @Prop() languages = 'fr';
  @Prop() api: string;
  @Prop() inBbox: string;
  @Prop() cities: string;
  @Prop() districts: string;
  @Prop() structures: string;
  @Prop() themes: string;
  @Prop() portals: string;
  @Prop() routes: string;
  @Prop() practices: string;
  @Prop() labels: string;
  @Prop() accessibilities: string;
  @Prop() ids: string;
  @Prop() offline = false;

  controller = new AbortController();
  signal = this.controller.signal;
  init: RequestInit = { cache: getCacheMode(), signal: this.signal };

  connectedCallback() {
    if (!state.api) {
      state.api = this.api;
      state.languages = this.languages.split(',');
      state.language = state.languages[0];
    }

    state.portalsFromProviders = this.portals;
    state.inBboxFromProviders = this.inBbox;
    state.citiesFromProviders = this.cities;
    state.districtsFromProviders = this.districts;
    state.structuresFromProviders = this.structures;
    state.themesFromProviders = this.themes;
    state.routesFromProviders = this.routes;
    state.practicesFromProviders = this.practices;
    state.labelsFromProviders = this.labels;
    state.accessibilitiesFromProviders = this.accessibilities;
    state.trekIdsFromProviders = this.ids;

    this.handleTreks();
  }

  disconnectedCallback() {
    this.controller.abort();
    state.networkError = false;
  }

  async handleTreks() {
    if (this.offline) {
      this.handleOfflineTreks();
    } else {
      this.handleOnlineTreks();
    }
  }

  async handleOfflineTreks() {
    let treksInStore: Treks = await getAllDataInStore('treks');
    if (treksInStore && treksInStore.length > 0) {
      state.difficulties = await this.handleOfflineProperty('difficulties');
      state.routes = await this.handleOfflineProperty('routes');
      state.practices = await this.handleOfflineProperty('practices');
      state.themes = await this.handleOfflineProperty('themes');
      state.cities = await this.handleOfflineProperty('cities');
      state.accessibilities = await this.handleOfflineProperty('accessibilities');
      state.labels = await this.handleOfflineProperty('labels');
      state.districts = await this.handleOfflineProperty('districts');
      state.durations = durations;
      state.lengths = lengths;
      state.elevations = elevations;
      treksInStore = await this.handleOfflineProperty('treks');
      this.sortTreks(treksInStore);
      if (this.offline) {
        treksInStore = treksInStore.filter(trek => trek.offline);
      }
      state.treks = treksInStore;
      state.currentTreks = treksInStore;
    } else {
      state.networkError = true;
    }
  }

  sortTreks(treks) {
    treks.sort((a, b) => {
      return a.name.localeCompare(b.name, undefined, {
        numeric: true,
        sensitivity: 'base',
      });
    });
  }

  async handleOfflineProperty(property, exclude: string[] = []) {
    const data = await getAllDataInStore(property);
    await setFilesFromStore(data, imagesRegExp, exclude);
    return data as any;
  }

  handleOnlineTreks() {
    Promise.all([
      fetch(`${state.api}trek_difficulty/?language=${state.language}${this.portals ? '&portals='.concat(this.portals) : ''}&fields=id,label,pictogram`, this.init),
      fetch(`${state.api}trek_route/?language=${state.language}${this.portals ? '&portals='.concat(this.portals) : ''}&fields=id,route,pictogram`, this.init),
      fetch(`${state.api}trek_practice/?language=${state.language}${this.portals ? '&portals='.concat(this.portals) : ''}&fields=id,name,pictogram`, this.init),
      fetch(`${state.api}theme/?language=${state.language}${this.portals ? '&portals='.concat(this.portals) : ''}&fields=id,label,pictogram`, this.init),
      getTrekAccessibility(state.api, state.language, this.portals, this.init),
      getLabel(state.api, state.language, this.portals, this.init),
      getDistricts(state.api, state.language, this.init),
      getTreksList(
        state.api,
        state.language,
        this.inBbox,
        this.cities,
        this.districts,
        this.structures,
        this.themes,
        this.portals,
        this.routes,
        this.practices,
        this.labels,
        this.accessibilities,
        this.ids,
        this.init,
      ),
    ])
      .then(responses => {
        responses.forEach(response => {
          if (response.status !== 200) {
            throw new Error('network error');
          }
        });
        return Promise.all(responses.map(response => response.json()));
      })
      .then(async ([difficulties, routes, practices, themes, accessibility, labels, districts, treks]) => {
        state.networkError = false;
        state.difficulties = difficulties.results;
        state.routes = routes.results;
        state.practices = practices.results.map(practice => ({ ...practice, selected: false }));
        state.themes = themes.results;
        state.accessibilities = accessibility.results;
        state.labels = labels.results;
        state.districts = districts.results;
        state.durations = durations;
        state.lengths = lengths;
        state.elevations = elevations;

        const cityIds = new Set<number>();
        if (treks && treks.results) {
          treks.results.forEach(trek => {
            if (trek.departure_city) {
              cityIds.add(trek.departure_city);
            }
            if (trek.cities) {
              trek.cities.forEach(c => cityIds.add(c));
            }
          });
        }

        let cities = [];
        if (cityIds.size > 0) {
          try {
            const citiesResponse = await getCities(state.api, state.language, this.init, Array.from(cityIds));
            const citiesData = await citiesResponse.json();
            cities = citiesData.results || [];
          } catch (e) {
            console.error('Failed to load cities', e);
          }
        }
        state.cities = cities;

        const treksWithOfflineValue = [];
        const treksWithDeparture = treks.results.filter(trek => trek.departure_geom !== null);

        for (let index = 0; index < treksWithDeparture.length; index++) {
          const offline = await trekIsAvailableOffline(treksWithDeparture[index].id);
          treksWithOfflineValue.push({ ...treksWithDeparture[index], offline });
        }
        this.sortTreks(treksWithOfflineValue);
        state.treks = treksWithOfflineValue;
        state.currentTreks = treksWithOfflineValue;
      })
      .catch(async () => {
        await this.handleOfflineTreks();
      });
  }

  render() {
    return <Host></Host>;
  }
}
