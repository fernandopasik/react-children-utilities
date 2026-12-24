import 'global-jsdom/register';

import { cleanup, render, screen } from '@testing-library/react';
import assert from 'node:assert';
import { beforeEach, describe, it } from 'node:test';
import React, {
  cloneElement,
  isValidElement,
  type FC,
  type PropsWithChildren,
  type ReactNode,
} from 'react';
import deepMap from './deepMap.ts';

const textUppercaser = (child: ReactNode): ReactNode =>
  typeof child === 'string' ? child.toUpperCase() : child;

const DeepMapped: FC<PropsWithChildren> = ({ children }) => (
  <div data-testid="deepmapped">
    {
      //
      deepMap(children, (child: ReactNode) => {
        if (isValidElement<{ 'data-testid': string }>(child) && child.type === 'b') {
          return cloneElement(child, {
            ...child.props,
            'data-testid': 'mapped',
          });
        }
        return child;
      })
    }
  </div>
);

beforeEach(() => {
  cleanup();
});

describe('deepMap', () => {
  it('nested elements', () => {
    render(
      <DeepMapped>
        <b>1</b>
        <b>2</b>
        test text
        <span>
          <b>3</b>
        </span>
        <div>
          <b>
            <b>4</b>
          </b>
        </div>
      </DeepMapped>,
    );

    assert.equal(screen.queryAllByTestId('mapped').length, 5);
  });

  it('non nested elements', () => {
    render(
      <DeepMapped>
        <b>1</b>
        <b>2</b>
      </DeepMapped>,
    );

    assert.equal(screen.queryAllByTestId('mapped').length, 2);
  });

  it('empty children', async () => {
    render(<DeepMapped />);

    const { textContent } = await screen.findByTestId('deepmapped');
    assert.equal(textContent, '');
  });

  it('text only children of an element', () => {
    render(
      <div data-testid="text">
        {deepMap(
          <>
            <p>
              text one<span>text two</span>
            </p>
            <p>text three</p>
          </>,
          textUppercaser,
        )}
      </div>,
    );

    assert.equal(screen.getByTestId('text').textContent, 'TEXT ONETEXT TWOTEXT THREE');
  });
});
