import { pageTitle } from 'ember-page-title';
import { LinkTo } from '@ember/routing';

<template>
  {{pageTitle "MyApp"}}
  <LinkTo @route="users">Users</LinkTo>

  {{outlet}}
</template>
