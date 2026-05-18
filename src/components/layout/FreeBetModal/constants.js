const getFreeBetTermsContent = (t, amount) => `
<h3>🎁 ${t('freeBetTerms.title')}</h3>

<h4>${t('freeBetTerms.whatIsPromotionTitle')}</h4>
<p>${t('freeBetTerms.whatIsPromotionDesc')}</p>
</br>

<h4>${t('freeBetTerms.whoIsEligibleTitle')}</h4>
<p>${t('freeBetTerms.whoIsEligibleDesc')}</p>
<ul>
<li>${t('freeBetTerms.eligible1')}</li>
<li>${t('freeBetTerms.eligible2')}</li>
<li>${t('freeBetTerms.eligible3', { amount })}</li>
<li>${t('freeBetTerms.eligible4')}</li>
</ul>
</br>

<h4>${t('freeBetTerms.howItWorksTitle')}</h4>
<ul>
<li>${t('freeBetTerms.how1', { amount })}</li>
<li>${t('freeBetTerms.how2')}</li>
<li>${t('freeBetTerms.how3')}</li>
<li>${t('freeBetTerms.how4')}</li>
</ul>
</br>

<h4>${t('freeBetTerms.rulesTitle')}</h4>
<ul>
<li>${t('freeBetTerms.rule1')}</li>
<li>${t('freeBetTerms.rule2')}</li>
<li>${t('freeBetTerms.rule3')}</li>
<li>${t('freeBetTerms.rule4')}</li>
<li>${t('freeBetTerms.rule5')}</li>
<li>${t('freeBetTerms.rule6')}</li>
</ul>
</br>

<h4>${t('freeBetTerms.rolloverTitle')}</h4>
<ul>
<li>${t('freeBetTerms.rollover1')}</li>
<li>${t('freeBetTerms.rollover2')}</li>
<li>${t('freeBetTerms.rollover3')}</li>
</ul>
</br>

<h4>${t('freeBetTerms.genuinePlayTitle')}</h4>
<p>${t('freeBetTerms.genuinePlayDesc')}</p>
<ul>
<li>${t('freeBetTerms.genuine1')}</li>
<li>${t('freeBetTerms.genuine2')}</li>
<li>${t('freeBetTerms.genuine3')}</li>
</ul>
</br>

<h4>${t('freeBetTerms.withdrawalsTitle')}</h4>
<ul>
<li>${t('freeBetTerms.withdrawal1')}</li>
<li>${t('freeBetTerms.withdrawal2')}</li>
<li>${t('freeBetTerms.withdrawal3')}</li>
</ul>
</br>

<h4>${t('freeBetTerms.fraudTitle')}</h4>
<ul>
<li>${t('freeBetTerms.fraud1')}</li>
<li>${t('freeBetTerms.fraud2')}</li>
<li>${t('freeBetTerms.fraud3')}</li>
<li>${t('freeBetTerms.fraud4')}</li>
</ul>

<p>${t('freeBetTerms.fraudNote')}</p>
<ul>
<li>${t('freeBetTerms.fraudAction1')}</li>
<li>${t('freeBetTerms.fraudAction2')}</li>
<li>${t('freeBetTerms.fraudAction3')}</li>
</ul>
</br>

<h4>${t('freeBetTerms.liabilityTitle')}</h4>
<p>${t('freeBetTerms.liabilityDesc')}</p>
</br>

<h4>${t('freeBetTerms.betskiRightsTitle')}</h4>
<p>${t('freeBetTerms.betskiRightsDesc1')}</p>
<p>${t('freeBetTerms.betskiRightsDesc2')}</p>
</br>

<h4>${t('freeBetTerms.finalInterpretationTitle')}</h4>
<p>${t('freeBetTerms.finalInterpretationDesc')}</p>
`;

export default getFreeBetTermsContent;
