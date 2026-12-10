"use strict";

import { CustomGrammar, customGrammarUtilities } from "occam-custom-grammars";

const { combinedCustomGrammarFromCustomGrammars } = customGrammarUtilities;

export function customGrammarFromNameAndEntries(name, entries) {
  const termBNF = entries.getTermBNF(),
        statementBNF = entries.getStatementBNF(),
        typeVocabulary = entries.getTypeVocabulary(),
        symbolVocabulary = entries.getSymbolVocabulary(),
        precedenceRelations = entries.getPrecedenceRelations(),
        customGrammar = CustomGrammar.fromNameTermBNFStatementBNFTypeVocabularySymbolVocabularyAndPrecedenceRelations(name, termBNF, statementBNF, typeVocabulary, symbolVocabulary, precedenceRelations);

  return customGrammar;
}

export function combinedCustomGrammarFromReleaseContexts(releaseContexts) {
  const customGrammars = releaseContexts.map((releaseContext) => {
    const customGrammar = releaseContext.getCustomGrammar();

    return customGrammar;
  });

  const combinedCustomGrammar = combinedCustomGrammarFromCustomGrammars(customGrammars);

  return combinedCustomGrammar;
}
